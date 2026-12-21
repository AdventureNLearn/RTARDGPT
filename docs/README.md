# RTARDGPT web app

The website uses the owner's supplied cyberpunk frog image and the 19 portable methods from the published framework. It works through a normal browser without a build step, account, external script, tracking, or backend. Project fields stay in page memory; refresh clears them. Copy or download the project brief when you want to keep it.

## GitHub Pages preparation

The proposed publishing source is this repository's `main` branch, `/docs` folder, after the web app changes are accepted. The .nojekyll file permits direct static hosting. No Actions workflow or settings change is required by this draft. Publishing and the actual Pages URL require separate authorization and confirmation in GitHub.

Website and installable GitHub App are independent. The optional [metadata adapter](../github-app/README.md) works on a local machine and does not need the website. The website works without the adapter.

The hero image is Owner-supplied artwork selected from the Owner's promotional imagery. Preserve its provenance; confirm artwork redistribution rights before changing those rights or using it outside the project. The framework license remains unchanged, including exclusions and notice requirements.

## Faith & Frens (community scaffold)

[Open the module](frens.html) from the Frens dashboard navigation. This is an optional Christian Scripture, prayer and fellowship area. Removing the two page links and `frens.html` / `frens.js` leaves the core project builder, methods and GitHub adapter intact.

### What works in the scaffold

- Reference and reflection prompt selected from 31 curated passages using the UTC calendar day. The cycle repeats; this is not YouVersion's editorial Verse of the Day feed.
- A 12-month recurring study with four weekly Scripture readings per theme and reusable discussion questions.
- One-click links to Bible App passages (WEBUS, translation ID 206), [YouVersion Prayer](https://www.bible.com/prayer), [reading plans](https://www.bible.com/reading-plans), and [Plan with Friends instructions](https://help.youversion.com/l/en/article/at3uptn298-plan-with-friends).
- A plain-text prayer/study invitation with optional local meeting time converted to UTC. Copy and share manually; the module never sends the message.

### Architecture decision

Keep the community module as standalone static HTML plus local JavaScript. A linked provider is sufficient for the immediate use case and avoids authentication, private prayer data, backend operation, moderation infrastructure, API tokens, or a database. The alternative, a native shared prayer room or discussion wall, would need explicit approval, access controls, moderation and reporting, consent, deletion and retention rules, and a verified realtime backend. Do not present it as implemented. YouVersion is the initial provider assumption; the owner may replace the link adapter with another provider.

Only curated references and original prompts are bundled. No Bible translation text, provider branding assets, user data, or third-party scripts are copied. The external provider controls accounts and sharing. Joining a YouVersion Plan with Friends requires a YouVersion account; RTARDGPT does not. No prayer data is uploaded to this project.

### Interface and acceptance

- `daily`: fixed [OSIS-like passage code, display label, reflection question] tuples; for example JAS.1.5 / James 1:5 / What decision needs wisdom today?
- `months`: fixed [theme, four [chapter code, display label] pairs]. Both selection clocks use UTC, including leap days and month/year boundaries.
- The link adapter accepts only the curated constants and constructs HTTPS Bible App URLs. It does not transmit form entries. Chapter links and range links require provider compatibility checks before release.
- Empty meeting time is valid. Invalid time clears the prepared invitation; copy never sends it. Clipboard unavailability falls back to selecting the preview text. No browser storage.
- Check normal daily and monthly selection, midnight/month/year rollover, blank and invalid meeting time, copy fallback, mobile and keyboard use, no network before links are clicked (apart from the same-origin page/script), and safe behavior offline. Confirm provider links on mobile and desktop; the optional app-side prayer/plan flow requires consenting users' own accounts.
- Rollback: revert this feature branch or its PR after approval, then check the existing project builder, methods and GitHub page remain functional. No migrations or infrastructure changes.

This is a review scaffold. No deployment, external account registration, or provider API integration is implied.
