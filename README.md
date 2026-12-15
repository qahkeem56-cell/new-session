# new-session

Work saved from a Claude Code cloud session (December 2026). Each folder is one project. Folders marked "site" are uploaded to Netlify as-is; the site ID is in that folder's `.netlify/state.json`.

| Folder | What it is | Live link |
|---|---|---|
| `atv-demo/` | Site. No-passcode demo copy of the ATV Staff Forms app (sample data only), plus `videos/` watch pages | https://atv-staff-forms-demo.netlify.app |
| `atv-video-site/` | Site. The three narrated walkthrough videos with short links and preview cards | https://atv-staff-videos.netlify.app |
| `atv-texts/` | Site. Text-reminder consent form, terms and privacy pages used for the Twilio toll-free registration | https://atv-staff-texts.netlify.app |
| `atv-videos/` | Caption-only versions of the three walkthrough videos (no voice) | |
| `cousins-app/` | Single-file clickable demo of the "Cousins" city-guide app idea | |
| `cheerio-bake/` | Site folder from earlier in the session | |
| `haus-holiday-email/` | Site. HAUS co-branded holiday email page | https://haus-holiday-email.netlify.app |
| `haus-holiday-backup/` | Original files from the holiday email site before the hero image was replaced | |
| `haus-tags/` | HAUS gift tag and note card print sheets (PDF) | |
| `haus-graphics/` | HAUS holiday graphic versions and the email preview image | |
| `tools/` | Scripts used to record and narrate the ATV walkthrough videos | |

## Notes

- The real ATV Staff Forms app (https://atv-staff-forms.netlify.app) is **not** in this repository. Its code lives elsewhere. `atv-demo/index.html` is the app's front end switched to its built-in sample mode.
- `tools/rec.js` records a role walkthrough of `atv-demo/index.html` with Playwright. `tools/narr.py` re-times the recording to a voice file and combines them with ffmpeg. Both have paths from the original session hard-coded and need editing before reuse.
- Voice recordings, passcodes and account logins are not stored here.
