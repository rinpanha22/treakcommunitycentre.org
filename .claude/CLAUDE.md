# Treak Community Centre website — notes for Claude

## How the site works
- Plain HTML/CSS/JS, no build step. 12 pages in the repo root, one stylesheet
  (`assets/css/styles.css`), one script (`assets/js/main.js`).
- The header and footer are copied into all 12 pages: change them in every file.
  `404.html` has them too; its local links must start with `/`.
- Hosted on GitHub Pages (`CNAME` = treakcommunitycentre.org). Whatever is on
  `main` goes live (see the publishing rule below). This folder starts with a
  dot, so Pages does not publish it.
- Photos: every photo has a `.jpg` and a `.webp` of the **same picture**. When a
  photo changes, regenerate both (WebP quality ~75, JPG ~78, max ~1200px wide)
  and update its `alt` text to describe the new picture.
- The CSS and JS links end in `?v=YYYYMMDD` on all 12 pages. **Whenever
  `styles.css` or `main.js` changes, update that number on every page**, or
  browsers keep the old saved files and the page looks broken (this happened
  in December 2026: "Dark Light modemode" in the menu, unstyled initials).
- Our Team, teacher cards: teachers come first, then assistants and local volunteers.
- The owner wants explanations in simple English.

## Analytics and privacy
- Google Analytics (`GA_ID`) and Cloudflare Web Analytics are both loaded by
  `main.js`, only after the visitor accepts.
- `privacy.html` describes what the site collects: update it when that changes.
  It has the same header and footer as the other pages.

## Rules
- **Publishing:** never merge into `main` (that puts changes live) until the
  owner says "publish". When they say "publish": open a pull request from the
  working branch into `main`, then merge it. Until then, only commit and push
  to the working branch.
- **Keep Web3Forms working.** Forms on `contact.html`, `donate.html` and `join-our-team.html`
  post to `https://api.web3forms.com/submit` and are sent by `main.js`. Do not
  change the `access_key`, the `botcheck` field, the `data-web3form` attribute,
  or the submit handler's behaviour.
- After any layout change, test at 320/360/390/430/768/1280px: no sideways
  scrolling, menu opens full height, dark mode works from both buttons.

- **On hold until Michael agrees:** the Group Visits page and its form, the
  volunteer form changes and the JustGiving button are on the working branch
  but not on `main`. A plain "publish" would put them live: check first that
  Michael has agreed.

## Content rules
- Only use photos of children when we have permission.
- Always write "300+ students".
- Do not mention a family contribution or class fee (such as "US$5 a month
  per child") anywhere on the site. The owner had it removed; do not restore it
  from old versions.
- Call Treak a community centre, not a school. Make no statement about what
  kind of school it is or is not.
- Footer: keep the Ministry of Interior letter number. Add no other
  registration number.
- The child protection page draft is `.claude/drafts/child-protection.html`
  (not published or linked). Publish it only when the owner confirms its rules
  and contact: move it to the root and bring its header, footer and `?v=`
  numbers up to date.
- **Do not publish yet:** the volunteer form now names the Code of Conduct.
  Wait until `child-protection.html` has the final text (not yet received) and
  is linked from the footer, Join Our Team, Contact and that checkbox.
- Never add the owner's website brief to the site or to git.
