# Lighthouse mobile scores (Performance / Accessibility / Best Practices / SEO)
Local run, Lighthouse default mobile throttling, dist served with gzip, median of 3 runs, Dec 19 2026.

| Page | Before (76e6845) | After |
| --- | --- | --- |
| Today (home) | 97 / 96 / 100 / 100 | 99 / 100 / 100 / 100 |
| Schedule | 100 / 97 / 100 / 100 | 99 / 100 / 100 / 100 |
| Speakers | 99 / 97 / 100 / 100 | 100 / 100 / 100 / 100 |
| More (new) | n/a | 99 / 100 / 100 / 100 (single run) |

Before, the failing accessibility audits were color-contrast and label-content-name-mismatch. Both pass after. CLS is 0 on every page. Performance varies by a few points between runs (one Schedule "after" run scored 87 while another Chrome was busy). The single-run JSON baselines are in lh-before-*.json.
Main JS: 414 KB to 340 KB (gzip 115 KB to 100 KB). Codelabs, Guide, Credits and the Plan drawer now load on demand.

## After owner round 2 (visual layer, 30 Days removed), median of 3
| Page | Score |
| --- | --- |
| Today | 98 / 100 / 100 / 100 |
| Schedule | 98 / 100 / 100 / 100 |
| Speakers | 98 / 100 / 100 / 100 |
| More | 98 / 100 / 100 / 100 |
CLS 0 on every run. Main JS is 346 KB (102 KB gzip).

## Final (after Veel logo and the uniform partner grid)
Today: median of 5 runs is 98 / 100 / 100 / 100 (runs: 71, 93, 98, 98, 98; the first run was an outlier, with TBT 0–20 ms on the rest). Schedule: median of 3 is 98 / 100 / 100 / 100. CLS 0 on every run.
