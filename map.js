(() => {
  const svg = document.getElementById('agent-graph');
  if (!svg) return;

  const NS = 'http://www.w3.org/2000/svg';
  const nodes = [
    { id: 'agent', title: 'Agents', sub: 'Perceive · reason · act · learn', x: 420, y: 282, w: 260, h: 70, kind: 'root' },
    { id: 'foundations', title: 'Agent foundations', sub: 'Agency · models · autonomy', x: 28, y: 35, w: 215, h: 56, kind: 'blue', topics: 'Agency · rationality · embodiment' },
    { id: 'math', title: 'Mathematical capabilities', sub: 'Logic · planning · computation', x: 305, y: 35, w: 220, h: 56, kind: 'purple', topics: 'Theorem proving · complexity · optimization' },
    { id: 'architecture', title: 'Architectures & cognition', sub: 'Goals · memory · world models', x: 575, y: 35, w: 220, h: 56, kind: 'blue', topics: 'BDI · hierarchy · metacognition' },
    { id: 'learning', title: 'Learning & adaptation', sub: 'RL · imitation · transfer', x: 857, y: 35, w: 215, h: 56, kind: 'blue', topics: 'Online · meta · evolutionary learning' },
    { id: 'action', title: 'Tools, action & environments', sub: 'APIs · robotics · perception', x: 28, y: 180, w: 220, h: 56, kind: 'orange', topics: 'Web · computer use · embodiment' },
    { id: 'memory', title: 'Memory & knowledge', sub: 'Retrieval · belief · context', x: 305, y: 168, w: 220, h: 56, kind: 'purple', topics: 'State · knowledge · uncertainty' },
    { id: 'planning', title: 'Planning & decision', sub: 'Search · policies · control', x: 575, y: 168, w: 220, h: 56, kind: 'purple', topics: 'POMDPs · control · decision theory' },
    { id: 'evaluation', title: 'Evaluation & methods', sub: 'Benchmarks · evidence · science', x: 852, y: 180, w: 220, h: 56, kind: 'orange', topics: 'Reliability · cost · reproducibility' },
    { id: 'swarms', title: 'Multi-agent systems & swarms', sub: 'Emergence · consensus · collectives', x: 28, y: 457, w: 230, h: 58, kind: 'purple', topics: 'Robotics · self-organization · markets' },
    { id: 'human', title: 'Human-agent interaction', sub: 'Teams · delegation · trust', x: 305, y: 535, w: 220, h: 58, kind: 'blue', topics: 'Interfaces · shared autonomy · society' },
    { id: 'governance', title: 'Safety, security & governance', sub: 'Oversight · robustness · accountability', x: 575, y: 535, w: 230, h: 58, kind: 'green', topics: 'Verification · privacy · misuse' },
    { id: 'deployment', title: 'Deployment & infrastructure', sub: 'Orchestration · monitoring · operations', x: 842, y: 457, w: 230, h: 58, kind: 'orange', topics: 'Protocols · traces · recovery' }
  ];
  const edges = [
    ['foundations','agent'], ['math','agent'], ['architecture','agent'], ['learning','agent'],
    ['action','agent'], ['memory','agent'], ['planning','agent'], ['evaluation','agent'],
    ['swarms','agent'], ['human','agent'], ['governance','agent'], ['deployment','agent'],
    ['foundations','math'], ['math','planning'], ['architecture','memory'], ['architecture','planning'],
    ['learning','memory'], ['learning','evaluation'], ['action','planning'], ['action','deployment'],
    ['swarms','action'], ['swarms','human'], ['swarms','governance'], ['human','governance'],
    ['deployment','evaluation'], ['deployment','governance'], ['evaluation','governance']
  ];
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const edgeEls = [];
  const nodeEls = {};

  function el(name, attrs = {}) {
    const out = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([key, value]) => out.setAttribute(key, value));
    return out;
  }

  edges.forEach(([from, to]) => {
    const a = byId[from], b = byId[to];
    const ax = a.x + a.w/2, ay = a.y + a.h/2;
    const bx = b.x + b.w/2, by = b.y + b.h/2;
    const line = el('path', { d: `M ${ax} ${ay} Q ${(ax+bx)/2} ${(ay+by)/2 + (by-ay)*.12} ${bx} ${by}`, class: 'edge', 'data-from': from, 'data-to': to });
    svg.appendChild(line); edgeEls.push(line);
  });

  nodes.forEach(node => {
    const g = el('g', { class: `graph-node${node.kind === 'root' ? ' is-root' : ''}`, tabindex: '0', role: 'button', 'aria-label': `${node.title}. ${node.sub}`, 'data-id': node.id, 'data-kind': node.kind || '' });
    const rect = el('rect', { x: node.x, y: node.y, width: node.w, height: node.h });
    const title = el('text', { x: node.x + 12, y: node.y + (node.kind === 'root' ? 29 : 23) }); title.textContent = node.title;
    const sub = el('text', { x: node.x + 12, y: node.y + (node.kind === 'root' ? 50 : 41), class: 'node-sub' }); sub.textContent = node.sub;
    g.append(rect, title, sub);
    if (node.topics) { const topic = el('text', { x: node.x + 12, y: node.y + node.h + 12, class: 'topic-label' }); topic.textContent = node.topics; g.appendChild(topic); }
    g.addEventListener('click', () => focusNode(node.id));
    g.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); focusNode(node.id); } });
    svg.appendChild(g); nodeEls[node.id] = g;
  });

  function focusNode(id) {
    const related = new Set([id]);
    edgeEls.forEach(edge => {
      const active = edge.dataset.from === id || edge.dataset.to === id;
      edge.classList.toggle('is-active', active);
      edge.classList.toggle('is-muted', !active);
      if (active) { related.add(edge.dataset.from); related.add(edge.dataset.to); }
    });
    Object.entries(nodeEls).forEach(([nodeId, node]) => {
      node.classList.toggle('is-active', nodeId === id);
      node.classList.toggle('is-muted', !related.has(nodeId));
    });
    document.querySelectorAll('.field').forEach(field => field.classList.toggle('is-active', field.querySelector(`[data-focus="${id}"]`) !== null));
    const directoryId = id === 'governance' ? 'safety' : id === 'deployment' ? 'action' : id;
    document.querySelectorAll('.field').forEach(field => field.classList.remove('is-active'));
    const directoryLink = document.querySelector(`.field-title[data-focus="${directoryId}"]`);
    if (directoryLink) directoryLink.closest('.field').classList.add('is-active');
  }

  document.querySelectorAll('[data-focus]').forEach(link => link.addEventListener('click', () => focusNode(link.dataset.focus)));
  document.querySelectorAll('[data-layer]').forEach(input => input.addEventListener('change', () => {
    const layer = input.dataset.layer;
    if (layer === 'fields') svg.classList.toggle('hide-fields', !input.checked);
    if (layer === 'connections') svg.classList.toggle('hide-connections', !input.checked);
    if (layer === 'topics') svg.classList.toggle('show-topics', input.checked);
  }));
  const style = el('style');
  style.textContent = '#agent-graph.hide-fields .graph-node:not(.is-root){display:none} #agent-graph.hide-connections .edge{display:none}';
  svg.appendChild(style);
})();
