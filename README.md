# Rozum website

Static site in English (`/`) and Ukrainian (`/uk/`). No trackers, cookies or third-party requests.

- **Change text:** edit `build.mjs`, run `node build.mjs`, commit the result.
- **Privacy pages:** `/privacy/` and `/uk/privacy/`, also linked from the app. When the app changes what it stores or sends, update both and the date.
- **New version:** publish a GitHub Release in this repository with the APK named exactly `rozum.apk`. The download button (`DOWNLOAD_URL` in `build.mjs`) always serves the latest release, so the site needs no change.
- **Add the hero photo:** save it as `assets/hero.jpg` (2880x1620) and rebuild. `assets/hero-uk.jpg` is an optional version for the Ukrainian page. Without a photo the hero is text only.
- **Change the address:** set `SITE` in `build.mjs`, rebuild, and update the links in `404.html`.
- **Deploy:** GitHub Pages, "Deploy from a branch", `main`, `/ (root)`.
- **Preview:** `python -m http.server 4173`, then open http://127.0.0.1:4173/.

The font is Nunito Sans (SIL Open Font License 1.1, see `assets/nunito-sans-OFL.txt`). App screenshots show invented example data.
