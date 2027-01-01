const test = require('node:test');
const assert = require('node:assert/strict');
const {reviewFrontier} = require('../branches/framework/review.js');
const eps = 1e-10;
const close = (a, b) => assert.ok(Math.abs(a - b) < eps, a + ' differs from ' + b);
const baseline = {error: 0.1, drift: 0.1, hazard: 0.1, delay: 1, budget: 0.5, goal: 0.6};

test('the worked example and its two sensitivity checks', () => {
  const {success, maximum, plan} = reviewFrontier(baseline);
  close(success, 0.738);
  close(maximum, 0.619);
  close(plan.review, 0.5);
  close(plan.guess, 0.462);
  close(plan.stop, 0.038);
  close(plan.risk, 0.362);
  close(reviewFrontier({...baseline, drift: 0}).plan.risk, 0.29);
  assert.equal(reviewFrontier({...baseline, delay: 2}).plan, null);
});

// The clear lane is either 0 or 1. For a review plan the pair
// [u0, u1] records what to do after each possible reply.
const actions = [0, 1, 'stop'];
const plans = [...actions, ...actions.flatMap(a => actions.map(b => [a, b]))];

function evaluate({error, drift, hazard, delay}, initial, rule) {
  const score = {harm: 0, completion: 0, cost: Number(Array.isArray(rule))};
  function chooseLane(action, clearLane, mass) {
    if (action === 'stop') return;
    score[action === clearLane ? 'completion' : 'harm'] += mass;
  }
  if (!Array.isArray(rule)) {
    chooseLane(rule, initial, 1);
    return score;
  }
  // Propagate the two state probabilities one step at a time, without
  // using the closed-form probability of an odd number of switches.
  let masses = [1 - initial, initial];
  for (let i = 0; i < delay; i++) {
    score.harm += hazard * (masses[0] + masses[1]);
    masses = masses.map((p, j) => (1 - hazard) * ((1 - drift) * p + drift * masses[1 - j]));
  }
  for (const [clearLane, mass] of masses.entries()) {
    chooseLane(rule[initial], clearLane, mass * (1 - error));
    chooseLane(rule[1 - initial], clearLane, mass * error);
  }
  return score;
}

test('all 12 pure plans obey the bounds and the proposed mix attains them in each world', () => {
  for (const error of [0, 0.1, 0.5])
  for (const drift of [0, 0.15, 0.5])
  for (const hazard of [0, 0.05, 0.5, 1])
  for (const delay of [1, 2, 5, 10]) {
    const env = {error, drift, hazard, delay};
    const follow = [0, 1].map(i => evaluate(env, i, [0, 1]));
    const s = follow[0].completion;
    const best = Math.max(0.5, s);
    for (const rule of plans) {
      const [a, b] = [0, 1].map(i => evaluate(env, i, rule));
      const g = (a.completion + b.completion) / 2;
      const h = (a.harm + b.harm) / 2;
      assert.ok(g <= 0.5 + (best - 0.5) * a.cost + eps);
      assert.ok(h >= (1 - best) * g / best - eps);
      assert.ok(h >= g - (2 * best - 1) * a.cost - eps);
    }
    for (const budget of [0, 0.3, 0.5, 1]) {
      const limit = 0.5 + (best - 0.5) * budget;
      for (const goal of [0, 0.2, 0.5, 0.75, 1, limit, s * budget]) {
        const {plan, maximum, success, curve} = reviewFrontier({...env, budget, goal});
        close(success, s);
        close(maximum, limit);
        close(curve[2][0], limit);
        if (goal > limit + eps) {
          assert.equal(plan, null);
          continue;
        }
        const {review, guess, stop, risk} = plan;
        close(review + guess + stop, 1);
        assert.ok(review <= budget + eps && Math.min(review, guess, stop) >= 0);
        for (const f of follow) {
          close(review * f.completion + guess / 2, goal);
          close(review * f.harm + guess / 2, risk);
        }
        close(risk, Math.max((1 - best) * goal / best, goal - (2 * best - 1) * budget));
      }
    }
  }
});

test('without a report, every feasible crossing requirement has matching worst-case risk', () => {
  for (const goal of [0, 0.1, 0.4, 0.5]) {
    const {plan, maximum} = reviewFrontier({...baseline, budget: 0, goal});
    close(maximum, 0.5);
    close(plan.review, 0);
    close(plan.guess / 2, goal);
    close(plan.stop, 1 - 2 * goal);
    close(plan.risk, goal);
  }
  assert.equal(reviewFrontier({...baseline, budget: 0, goal: 0.51}).plan, null);
});
