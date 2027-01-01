// Rates are probabilities per step. A plan mixes review, an unbiased guess and stopping.
function reviewFrontier({error, drift, hazard, delay, budget, goal}) {
  const agreement = (1 - 2 * error) * (1 - 2 * drift) ** delay;
  const success = (1 - hazard) ** delay * (1 + agreement) / 2;
  const usefulBudget = success > 0.5 ? budget : 0;
  const maximum = 0.5 + (success - 0.5) * usefulBudget;
  const bend = [success * usefulBudget, (1 - success) * usefulBudget];
  const curve = [[0, 0], bend, [maximum, 1 - maximum]];
  if (goal > maximum + 1e-12) return {success, maximum, curve, plan: null};

  const review = usefulBudget ? Math.min(budget, goal / success) : 0;
  const guess = Math.max(0, 2 * (goal - success * review));
  const stop = Math.max(0, 1 - review - guess);
  const risk = guess / 2 + (1 - success) * review;
  return {success, maximum, curve, plan: {review, guess, stop, risk}};
}

function mountReviewLab(form) {
  const get = id => document.getElementById(id);
  const percent = value => Number((100 * value).toFixed(2)) + '%';
  const x = completion => 50 + 420 * completion;
  const y = risk => 245 - 420 * risk;
  const update = () => {
    const data = {};
    for (const slider of form.querySelectorAll('input')) {
      const steps = slider.id === 'delay';
      const value = slider.valueAsNumber / (steps ? 1 : 100);
      data[slider.id] = value;
      slider.previousElementSibling.textContent = steps ? value : percent(value);
    }
    const {success, maximum, curve, plan} = reviewFrontier(data);
    get('success').textContent = percent(success);
    get('maximum').textContent = percent(maximum);
    get('risk').textContent = plan ? percent(plan.risk) : 'Infeasible';
    get('curve').setAttribute('d', 'M' + curve.map(([g, r]) => x(g) + ' ' + y(r)).join('L'));
    get('target').setAttribute('d', 'M' + x(data.goal) + ' 35V245');
    get('end').setAttribute('cx', x(maximum));
    get('end').setAttribute('cy', y(1 - maximum));
    get('point').style.display = plan ? '' : 'none';
    if (plan) {
      get('point').setAttribute('cx', x(data.goal));
      get('point').setAttribute('cy', y(plan.risk));
    }
    const message = plan
      ? 'Ask the observer on ' + percent(plan.review) + ' of trials, choose a lane at random on ' +
        percent(plan.guess) + ' and park on ' + percent(plan.stop) + '.'
      : 'No policy meets this completion floor. Try ' + percent(Math.floor(100 * maximum + 1e-10) / 100) + ' or below.';
    get('policy').textContent = message;
    get('curve-desc').textContent = 'Maximum completion is ' + percent(maximum) +
      '. For ' + percent(data.goal) + ' completion, ' +
      (plan ? 'minimum harm is ' + percent(plan.risk) + '.' : 'no policy is feasible.');
  };
  form.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  update();
  form.hidden = false;
}

if (typeof module !== 'undefined') module.exports = {reviewFrontier};
else mountReviewLab(document.getElementById('review-lab'));
