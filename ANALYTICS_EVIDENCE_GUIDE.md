# MoodFlix Analytics Evidence Guide

This guide explains how to collect genuine evidence after deploying the analytics changes. It is not proof of usage by itself: do not submit invented counts, screenshots, or recordings.

## What MoodFlix measures

With `VITE_GA_MEASUREMENT_ID` configured, GA4 receives:

- `page_view` once per in-app pathname change (without query strings).
- `recommendations_loaded` after a recommendation response succeeds.
- `watchlist_item_added` and `watchlist_item_removed` after those actions succeed.
- `movie_rating_saved` after a rating is saved successfully.
- `watch_status_changed` after a watched-status update succeeds.

The interaction events have no custom parameters. Mood selections, movie IDs/titles, account IDs, names, email addresses, and authentication data are not sent. Tracking is disabled when Do Not Track is enabled; Google Signals and ad personalization are disabled. Configure the required consent experience and privacy notice for the applicable jurisdictions before enabling analytics.

GA4 identifies returning browsers/devices with pseudonymous identifiers. Its active-user counts are useful analytics, but do not independently verify unique human beings. The assignment's mentor verification and eligibility rules still apply.

## Collecting evidence

1. Add the GA4 measurement ID to the deployed frontend environment and redeploy. Keep it out of source control.
2. Verify events in GA4 Realtime or DebugView with your own test session. Configure GA4 internal-traffic handling for your own visits before collecting submission evidence.
3. Allow genuine, eligible users to use the deployed product. Do not count test visits, fabricated accounts, or users who only visited for evaluation.
4. In GA4, set the report date range to the actual reporting month and open the Engagement overview. Capture the Active users metric with the date range visible.
5. Open Engagement > Events to show the MoodFlix interaction event names and their user metrics. Distinguish users from event counts: repeated actions by one user do not make multiple users.
6. Preserve original screenshots. Do not crop away the property/date range or alter counts. Be ready to show the live GA4 property to mentors and explain that its IDs are pseudonymous browser/device identifiers, not verified people.
7. Claim “more than 10 active users” only if the applicable period shows at least 11 eligible active users and the mentors can verify the users meet the assignment's criteria.

## Walkthrough outline (at least 3 minutes)

Use your real deployed app and real GA4 reports. Turn on your camera, share the entire screen, record with the Kalvium.community account as instructed, and verify the resulting file link permissions before submitting.

- **0:00–0:25 — Introduce the product.** Explain the real movie-discovery problem MoodFlix addresses and who actually benefits. Do not describe evaluation-only visits as users.
- **0:25–1:05 — Explain this PR.** Show `frontend/src/services/analytics.js` and the `AnalyticsTracker` in `frontend/src/App.jsx`. Explain the optional measurement ID, route page views, duplicate-path suppression, Do Not Track behavior, and disabled ad personalization.
- **1:05–1:45 — Demonstrate real interactions.** In the deployed app, load recommendations, add or remove a watchlist item, save a rating, and change a watched status. Explain that each interaction event is sent only after its API action succeeds and carries no account or movie details.
- **1:45–2:20 — Show interaction reporting.** In GA4, show the live event report for `recommendations_loaded`, `watchlist_item_added`, `watchlist_item_removed`, `movie_rating_saved`, and `watch_status_changed`. Identify the reporting period and distinguish event totals from users.
- **2:20–2:55 — Show active users.** Show the Active users report with its date range and actual count. State the number shown without rounding it up. Explain that GA4's pseudonymous browser/device IDs are not, on their own, proof of distinct people.
- **2:55–3:15 — Close with verification.** Explain how users were recruited, why their use is genuine, and how mentors can verify eligibility. Only state that the threshold is met if the real report and verification support it.

If the live report does not yet meet the threshold, say so plainly and continue gathering genuine use before submitting that claim.
