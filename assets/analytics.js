/* Cégep Tracker: analytics maths.
 *
 * Pure functions only (no DOM, no app state), so every number on the Analytics
 * page can be unit-tested in node. app.js feeds them the sessions/projects and
 * renders the result.
 *
 * Conventions
 *  - Days are LOCAL calendar days. Weeks run Monday to Sunday (same as the
 *    dashboard's weekly goal).
 *  - Day-level statistics use COMPLETE days only (first session day up to
 *    yesterday); today is still in progress and would drag the mean down.
 *  - Week-level statistics use COMPLETE weeks only, starting at the first full
 *    week after the first session, so a partial first week can't fake a trend.
 *  - "Pause my progress" (term break) is a STRICT FREEZE: every paused day,
 *    studied or not, is removed from every day-level series (so it neither
 *    grows nor breaks a streak, and never moves an average), and a week that
 *    touches a paused day is removed from every week-level series (goal
 *    attainment, trend, forecast, planned vs actual).
 *    Exception, the day the pause was turned on: if it has study that counts,
 *    it stays in (study done before pausing is not lost). Sessions STARTED
 *    during a pause carry `inPause: true` and never count in any statistic.
 */
(function (root) {
  'use strict';

  const DAY_MS = 86400000;

  // ---------- dates ----------
  const pad = (n) => String(n).padStart(2, '0');
  function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function dayKey(d) { const x = new Date(d); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; }
  function parseKey(key) { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d); }
  // Whole calendar days from a to b (DST-safe).
  function dayDiff(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / DAY_MS); }
  function mondayOf(d) { const x = startOfDay(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  // 0 = Monday ... 6 = Sunday
  function weekdayIndex(d) { return (new Date(d).getDay() + 6) % 7; }

  // ---------- descriptive stats ----------
  function sum(a) { let s = 0; for (const v of a) s += v; return s; }
  function mean(a) { return a.length ? sum(a) / a.length : null; }
  function median(a) {
    if (!a.length) return null;
    const s = a.slice().sort((x, y) => x - y);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  // Sample variance / standard deviation (n - 1).
  function variance(a) {
    if (a.length < 2) return null;
    const m = mean(a);
    let ss = 0;
    for (const v of a) ss += (v - m) * (v - m);
    return ss / (a.length - 1);
  }
  function sd(a) { const v = variance(a); return v === null ? null : Math.sqrt(v); }

  // ---------- distributions ----------
  function lnGamma(x) {
    const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    let y = x, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j++) ser += c[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  function betacf(a, b, x) {
    const MAXIT = 300, EPS = 3e-14, FPMIN = 1e-300;
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= MAXIT; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }
  // Regularised incomplete beta I_x(a, b).
  function regIncBeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  }
  // Two-tailed p-value of Student's t with `df` degrees of freedom.
  function tTwoTailedP(t, df) {
    if (!Number.isFinite(t) || !(df > 0)) return null;
    return regIncBeta(df / (df + t * t), df / 2, 0.5);
  }
  function erfc(x) {
    const z = Math.abs(x);
    const t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  // Two-tailed p-value of a standard normal z.
  function zTwoTailedP(z) { return Number.isFinite(z) ? erfc(Math.abs(z) / Math.SQRT2) : null; }

  // ---------- tests / models ----------
  // Welch's two-sample t-test (does not assume equal variances).
  function welchTTest(a, b) {
    if (a.length < 2 || b.length < 2) return null;
    const m1 = mean(a), m2 = mean(b), v1 = variance(a), v2 = variance(b);
    const q1 = v1 / a.length, q2 = v2 / b.length, se2 = q1 + q2;
    const base = { n1: a.length, n2: b.length, mean1: m1, mean2: m2, diff: m1 - m2 };
    if (se2 === 0) return { ...base, t: null, df: null, p: m1 === m2 ? 1 : 0, degenerate: true };
    const t = (m1 - m2) / Math.sqrt(se2);
    const df = (se2 * se2) / ((q1 * q1) / (a.length - 1) + (q2 * q2) / (b.length - 1));
    return { ...base, t, df, p: tTwoTailedP(t, df), degenerate: false };
  }

  // Ordinary least squares of y on x = 0..n-1 (time in weeks).
  function linearRegression(y) {
    const n = y.length;
    if (n < 3) return null;
    const xs = y.map((_, i) => i);
    const mx = mean(xs), my = mean(y);
    let sxx = 0, sxy = 0, syy = 0;
    for (let i = 0; i < n; i++) { sxx += (xs[i] - mx) ** 2; sxy += (xs[i] - mx) * (y[i] - my); syy += (y[i] - my) ** 2; }
    const slope = sxy / sxx;
    const intercept = my - slope * mx;
    let sse = 0;
    for (let i = 0; i < n; i++) sse += (y[i] - (intercept + slope * xs[i])) ** 2;
    const r2 = syy === 0 ? 0 : 1 - sse / syy;
    const seSlope = Math.sqrt((sse / (n - 2)) / sxx);
    let p;
    if (seSlope === 0) p = slope === 0 ? 1 : 0;
    else p = tTwoTailedP(slope / seSlope, n - 2);
    return { n, slope, intercept, r2: Math.max(0, r2), p };
  }

  // Two-proportion z-test (pooled), for "do tasks with subtasks finish more often?".
  function twoProportionTest(x1, n1, x2, n2) {
    if (!n1 || !n2) return null;
    const p1 = x1 / n1, p2 = x2 / n2, pool = (x1 + x2) / (n1 + n2);
    const se = Math.sqrt(pool * (1 - pool) * (1 / n1 + 1 / n2));
    if (se === 0) return { p1, p2, diff: p1 - p2, z: null, p: p1 === p2 ? 1 : 0 };
    const z = (p1 - p2) / se;
    return { p1, p2, diff: p1 - p2, z, p: zTwoTailedP(z) };
  }

  // ---------- time series building ----------
  function sessionDayMap(sessions) {
    const map = new Map();
    for (const s of sessions) {
      if (s.inPause) continue; // started during a pause: saved, but never counted in stats
      const when = new Date(s.completedAt);
      if (Number.isNaN(when.getTime())) continue;
      const k = dayKey(when);
      map.set(k, (map.get(k) || 0) + Number(s.minutes || 0));
    }
    return map;
  }

  function firstDay(dayMap) {
    let min = null;
    for (const k of dayMap.keys()) if (min === null || k < min) min = k;
    return min ? parseKey(min) : null;
  }

  // Zero-filled daily minutes from the first session day through `lastDay`.
  function dailySeries(dayMap, start, lastDay) {
    const out = [];
    if (!start || lastDay < start) return out;
    const n = dayDiff(start, lastDay) + 1;
    for (let i = 0; i < n; i++) {
      const date = addDays(start, i);
      out.push({ date, minutes: dayMap.get(dayKey(date)) || 0 });
    }
    return out;
  }

  // Complete Monday-Sunday weeks, zero-filled.
  function weeklySeries(dayMap, first, today) {
    if (!first) return [];
    let monday = mondayOf(first);
    if (dayKey(monday) !== dayKey(first)) monday = addDays(monday, 7); // skip the partial first week
    const out = [];
    for (let m = monday; dayDiff(addDays(m, 6), today) > 0; m = addDays(m, 7)) {
      let total = 0;
      for (let i = 0; i < 7; i++) total += dayMap.get(dayKey(addDays(m, i))) || 0;
      out.push({ monday: m, minutes: total });
    }
    return out;
  }

  function thisWeekMinutes(dayMap, today) {
    const monday = mondayOf(today);
    let total = 0;
    for (let i = 0; i < 7; i++) total += dayMap.get(dayKey(addDays(monday, i))) || 0;
    return total;
  }

  // ---------- pause ("Pause my progress") ----------
  // `pauses` is a list of { start: 'YYYY-MM-DD', end: 'YYYY-MM-DD' | null }.
  // end === null means the pause is still on, so it runs through `today`.
  // Returns a function telling whether a given date falls inside any pause,
  // with .isStart(date) telling whether it is the day a pause was turned on.
  function pauseChecker(pauses, today) {
    const todayKey = dayKey(today);
    const list = (Array.isArray(pauses) ? pauses : [])
      .filter((p) => p && typeof p.start === 'string')
      .map((p) => ({ start: p.start, end: typeof p.end === 'string' ? p.end : todayKey }));
    // Keys are zero-padded 'YYYY-MM-DD', so string order is date order.
    const isPaused = (date) => { const k = dayKey(date); return list.some((p) => k >= p.start && k <= p.end); };
    isPaused.isStart = (date) => { const k = dayKey(date); return list.some((p) => k === p.start); };
    return isPaused;
  }

  // Strict freeze: remove every paused day so the pause changes nothing. The only day kept is
  // the pause's start day when it has counted study (done before, or running when, the pause began;
  // sessions started during the pause are already left out by sessionDayMap).
  function dropPausedDays(daily, isPaused) {
    return daily.filter((d) => !isPaused(d.date) || (d.minutes > 0 && isPaused.isStart && isPaused.isStart(d.date)));
  }

  // Remove weeks that contain at least one paused day.
  function dropPausedWeeks(weeks, isPaused) {
    return weeks.filter((w) => { for (let i = 0; i < 7; i++) if (isPaused(addDays(w.monday, i))) return false; return true; });
  }

  // ---------- individual analyses ----------
  function describeDaily(daily) {
    const values = daily.map((d) => d.minutes);
    return { n: values.length, mean: mean(values), median: median(values), sd: sd(values), total: sum(values) };
  }

  function weekdayProfile(daily) {
    const buckets = Array.from({ length: 7 }, () => []);
    for (const d of daily) buckets[weekdayIndex(d.date)].push(d.minutes);
    const days = buckets.map((vals, index) => ({ index, n: vals.length, mean: mean(vals) }));
    const usable = days.filter((d) => d.n > 0);
    if (!usable.length) return { days, best: null, worst: null };
    const best = usable.reduce((a, b) => (b.mean > a.mean ? b : a));
    const worst = usable.reduce((a, b) => (b.mean < a.mean ? b : a));
    return { days, best: best.mean === worst.mean ? null : best, worst: best.mean === worst.mean ? null : worst };
  }

  function weekdayVsWeekend(daily) {
    const wk = [], we = [];
    for (const d of daily) (weekdayIndex(d.date) >= 5 ? we : wk).push(d.minutes);
    return { weekday: wk, weekend: we, test: welchTTest(wk, we) };
  }

  function goalAttainment(weeks, goal) {
    const hit = weeks.filter((w) => w.minutes >= goal).length;
    return { weeks: weeks.length, hit, rate: weeks.length ? hit / weeks.length : null, goal };
  }

  function forecastNextWeek(weeks) {
    const y = weeks.map((w) => w.minutes);
    if (y.length < 2) return null;
    const k = Math.min(3, y.length);
    const ma = mean(y.slice(-k));
    let ses = null, alpha = null;
    if (y.length >= 3) {
      let bestSse = Infinity;
      for (let a = 0.1; a <= 0.9001; a += 0.05) {
        let level = y[0], sse = 0;
        for (let i = 1; i < y.length; i++) { sse += (y[i] - level) ** 2; level = a * y[i] + (1 - a) * level; }
        if (sse < bestSse) { bestSse = sse; alpha = a; ses = level; }
      }
      alpha = Math.round(alpha * 100) / 100;
    }
    return { n: y.length, window: k, ma, ses, alpha };
  }

  // Streaks = runs of consecutive active days. `daily` runs to the last day
  // we can judge (today if active, otherwise yesterday). A streak that touches
  // the end of the series may still be running, so it is "ongoing" (censored):
  // it counts as continued for every day it already passed, but its last day is
  // not counted as an observed stop.
  function streakAnalysis(daily) {
    const runs = [];
    let len = 0;
    daily.forEach((d, i) => {
      if (d.minutes > 0) len++;
      if (d.minutes <= 0 || i === daily.length - 1) {
        if (len > 0) runs.push({ length: len, ongoing: d.minutes > 0 && i === daily.length - 1 });
        len = 0;
      }
    });
    const completed = runs.filter((r) => !r.ongoing);
    const maxLen = runs.reduce((m, r) => Math.max(m, r.length), 0);
    const table = [];
    for (let n = 1; n <= maxLen; n++) {
      let atRisk = 0, continued = 0;
      for (const r of runs) {
        if (r.length > n) { atRisk++; continued++; }
        else if (r.length === n && !r.ongoing) atRisk++;
      }
      if (atRisk) table.push({ day: n, atRisk, continued, probability: continued / atRisk });
    }
    const lengths = runs.map((r) => r.length);
    return {
      count: runs.length,
      avgLength: mean(lengths),
      avgCompleted: completed.length ? mean(completed.map((r) => r.length)) : null,
      longest: maxLen,
      ongoing: runs.find((r) => r.ongoing) || null,
      table
    };
  }

  // Tasks ----------------------------------------------------------------
  function taskStats(projects, today) {
    const todayStart = startOfDay(today);
    const lateOpen = [], lateDone = [];
    let withDeadline = 0, legacyDone = 0;
    const perProject = [];
    let subOn = { n: 0, done: 0 }, subOff = { n: 0, done: 0 };

    for (const project of projects) {
      let done = 0;
      for (const task of project.tasks || []) {
        if (task.completed) done++;
        const hasSubs = Array.isArray(task.subtasks) && task.subtasks.length > 0;
        const bucket = hasSubs ? subOn : subOff;
        bucket.n++; if (task.completed) bucket.done++;

        if (task.dueDate) {
          withDeadline++;
          const due = parseKey(task.dueDate);
          if (Number.isNaN(due.getTime())) continue;
          if (!task.completed) {
            const late = dayDiff(due, todayStart);
            if (late > 0) lateOpen.push(late);
          } else if (task.completedAt) {
            const late = dayDiff(due, new Date(task.completedAt));
            if (late > 0) lateDone.push(late);
          } else {
            legacyDone++; // finished before completion dates were recorded
          }
        }
      }
      const total = (project.tasks || []).length;
      perProject.push({ id: project.id, name: project.name, color: project.color, category: project.category, total, done, rate: total ? done / total : null });
    }

    const allLate = lateOpen.concat(lateDone);
    return {
      overdue: {
        count: allLate.length,
        avgDays: mean(allLate),
        open: { n: lateOpen.length, avgDays: mean(lateOpen) },
        done: { n: lateDone.length, avgDays: mean(lateDone) },
        withDeadline,
        legacyDone
      },
      perProject,
      subtasks: {
        withSubs: { ...subOn, rate: subOn.n ? subOn.done / subOn.n : null },
        without: { ...subOff, rate: subOff.n ? subOff.done / subOff.n : null },
        test: twoProportionTest(subOn.done, subOn.n, subOff.done, subOff.n)
      },
      totalTasks: subOn.n + subOff.n
    };
  }

  // ---------- orchestrator ----------
  /**
   * @param {object} input
   *   sessions: [{completedAt, minutes, projectId}]   (already filtered to the scope)
   *   projects: [{id,name,color,category,tasks}]       (already filtered to the scope)
   *   goal: weekly goal (minutes) for this scope
   *   sphereData: [{sphere, goal, sessions}]           (for planned vs actual)
   *   allSessions: every session, unfiltered           (anchors planned vs actual)
   *   pauses: [{start, end}] "Pause my progress" periods (end null = still paused)
   *   today: Date (injectable for tests)
   */
  function compute(input) {
    const today = startOfDay(input.today || new Date());
    const yesterday = addDays(today, -1);
    const dayMap = sessionDayMap(input.sessions || []);
    const first = firstDay(dayMap);

    // Paused days and weeks touching a pause are left out (see pauseChecker / dropPausedDays).
    const isPaused = pauseChecker(input.pauses, today);
    const allDaily = dailySeries(dayMap, first, yesterday);
    const allWeeks = weeklySeries(dayMap, first, today);
    const daily = dropPausedDays(allDaily, isPaused);
    const weeks = dropPausedWeeks(allWeeks, isPaused);
    const weekMinutes = weeks.map((w) => w.minutes);

    const activeToday = (dayMap.get(dayKey(today)) || 0) > 0;
    const streakDaily = dropPausedDays(dailySeries(dayMap, first, activeToday ? today : yesterday), isPaused);

    // Planned vs actual always looks at every sphere over the same weeks, whatever scope is selected.
    const globalFirst = input.allSessions ? firstDay(sessionDayMap(input.allSessions)) : first;
    const planned = (input.sphereData || []).map((s) => {
      const m = sessionDayMap(s.sessions);
      const wk = dropPausedWeeks(weeklySeries(m, globalFirst, today), isPaused).map((w) => {
        let total = 0;
        for (let i = 0; i < 7; i++) total += m.get(dayKey(addDays(w.monday, i))) || 0;
        return total;
      });
      const avg = wk.length ? mean(wk) : null;
      return { sphere: s.sphere, goal: s.goal, weeks: wk.length, avgActual: avg, thisWeek: thisWeekMinutes(m, today), ratio: avg !== null && s.goal ? avg / s.goal : null };
    });

    return {
      hasData: dayMap.size > 0,
      firstDay: first,
      sessionCount: (input.sessions || []).length,
      daily: describeDaily(daily),
      weekdays: weekdayProfile(daily),
      weekend: weekdayVsWeekend(daily),
      goal: goalAttainment(weeks, input.goal),
      trend: { weeks, fit: linearRegression(weekMinutes) },
      forecast: forecastNextWeek(weeks),
      thisWeek: thisWeekMinutes(dayMap, today),
      streaks: streakAnalysis(streakDaily),
      planned,
      tasks: taskStats(input.projects || [], today),
      // How much the pause removed, so the page can say so.
      pause: { days: allDaily.length - daily.length, weeks: allWeeks.length - weeks.length }
    };
  }

  const api = {
    compute,
    // exported for tests
    mean, median, sd, variance, welchTTest, linearRegression, twoProportionTest,
    tTwoTailedP, zTwoTailedP, regIncBeta, streakAnalysis, forecastNextWeek, weeklySeries,
    dailySeries, sessionDayMap, taskStats, goalAttainment, weekdayProfile, dayKey, parseKey, dayDiff,
    pauseChecker, dropPausedDays, dropPausedWeeks
  };
  root.CTAnalytics = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
