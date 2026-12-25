# Safart Tunisie website

Static site for GitHub Pages. No build step. Domain: safarttunisie.com (the `CNAME` file keeps it).

## What is in this folder

| File | What it does |
|---|---|
| `index.html` | The whole home page: map, Odyssey, inquiry form |
| `site-data.js` | **The file you edit**: prices, tour text, WhatsApp number, operator name, EmailJS and Firebase keys |
| `tunisia-map.js` | Generated map outlines and monument pins. Do not edit by hand |
| `privacy.html`, `terms.html`, `404.html` | Legal pages and the not-found page |
| `admin.html` | Your private panel. Shows inquiries with the new fields (phone, country, wishlist, consent) |
| `assets/` | Logo, icons, social preview image |
| `robots.txt`, `sitemap.xml` | Search engines. `admin.html` is excluded |
| `firestore.rules.txt` | Security rules to add in Firebase (step 3) |

## Deploy in 4 steps

1. **Replace the repo contents.** In the `alizitouni/safar-travel` repo, delete the old pages (`andalusia.html`, `blog.html`, `dubai.html`, `istanbul.html`, `malaysia.html`, `maldives.html`, `morocco.html`, `packages.html`, `safar-chat.html`, `fix.nojekyll`, `safart-assets-update.zip`, `assets/,`) and upload everything in this folder, including the `assets` folder. Keep `CNAME`. Commit to `main`.
2. **Check GitHub Pages.** Repo, Settings, Pages: source is `main` and `/ (root)`, custom domain `safarttunisie.com`, "Enforce HTTPS" ticked.
3. **Add the Firebase rules.** Firebase console, Firestore, Rules. Paste the two blocks from `firestore.rules.txt` inside your existing rules (do not replace the file) and change the admin email. Publish.
4. **Send a test inquiry** from the live site. Check that it shows in `safarttunisie.com/admin.html` and that the email arrives.

## Things to confirm before you promote it

- `site-data.js` has `showPrices: true`. Set it to `false` to hide the group prices until Tunisian Blue Sky confirms them.
- The EmailJS template `template_20g010c` was made for the old site. Its subject and wording may still say Safart Tours.
- Firebase: Authentication, Settings, Authorized domains must include `safarttunisie.com`.
- Sales rules: this site only collects inquiries. Tunisian Blue Sky should make the sale. Check requirements for selling to the US, Canada and France with them before you take payments.

## Changing things later

- New tour or price: edit `site-data.js`.
- Forwarding inquiries to the operator with a coupon link: the inquiry already stores `partner`, `couponCode` and `redirectUrl` (all `null` for now).
- Different monuments or pins: they come from the generator in the working folder (`curated.mjs`, `build.mjs`), then `tunisia-map.js` is rebuilt.
