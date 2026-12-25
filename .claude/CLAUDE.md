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

## Before the next publish (Google Ad Grants work)
Part of this work is live (pledge form, thank-you page, events, "Who We Are").
Still held: the new volunteer form, `child-protection.html`, their links, and the
school-licence paragraph. Build each release from `main`, not by merging this
branch, because of the test key.
If the owner says "publish" while any of these is open, stop and ask first.
- The working branch uses the owner's **TEST** Web3Forms key. Restore the
  original `a4c42986-1447-4009-9e6b-3a0b6224759c` on all three forms, remove
  "TEST - " from the three `subject` fields, show the owner the lines that
  prove it, then publish. Squash-merge, so the test key does not enter the
  history of `main`.
- **Do not publish `child-protection.html` or the new volunteer form** until the
  owner confirms the rules and the contact person. If other work is published
  first, leave out both, plus every link to that page and to
  `join-our-team.html#apply`, and the matching privacy text.
- `child-protection.html` is removed until the rules are confirmed (the draft is
  in git history, commit before "Apply owner list"). The paragraph
  at the top of `programmes.html` depends on there being no school licence.
- Left out until confirmed: number of children in the Children's Programme,
  reply time on the thank-you pages, annual report link, contact for concerns.
- Never add the owner's website brief to the site or to git.

## Where form messages go
The original Web3Forms key is meant to send to info@treakcommunitycentre.org;
a Gmail filter forwards a copy to salin@concertcambodia.org. Michael sends the
PDF form directly to anyone who needs it.

## Done (December 2026, steps 1–3)
- Mobile menu fixed (blur moved to `.site-header::before`), header fits phones,
  dark-mode button moves into the menu under 480px.
- Our Team: initials placeholders where staff photos are missing
  (look for `PHOTO NEEDED` comments in `our-team.html`).
- New photos re-compressed; JPG copies now match the WebP; alt text fixed.
- Favicon (temporary "T" icon), full share-image URLs, bigger tap targets,
  unused garden photos removed.

## Next: steps 4–7 (waiting on the owner)
4. **Correct content** once the owner confirms the facts. Search for `CHECK:`
   comments. Known issues:
   - Children's Programme number and village figures.
   - Plastic bricks: the site says they help build homes (owner's text). The owner
     will ask Michael; the toilets wording was removed for now.
   - Confirmed by the owner: **always write "300+ students"** (new students join on 4 January 2027; older briefs and handoff files give a smaller, out-of-date number); classes are free (families
     may choose to give $5 a month per child); teacher pay is $180 to $230 a
     month; the $190 sponsorship "supports a teacher's salary".
   - join-our-team.html says donations cover "rent", but the site was bought in 2014.
   - Volunteer fees, $50 bike deposit, all sponsorship amounts.
   - Donation links: JustGiving (ian-walker-334) is hidden in an HTML comment
     on donate.html; on 24 Dec 2026 it said donations cannot be made to it;
     GoFundMe; bank details are by email only. The old scan stays at
     assets/docs/treak-bank-transfer-details.pdf, unlinked, for Michael; it is
     out of date. Waiting for confirmed details from ConCERT.
   - Que Rico link on about.html (old http address, probably dead).
   - Covid wording on volunteer-opportunities.html; construction "still to do" list.
   - Emails are mixed (info@treakcommunitycentre.org, salin@/sary@/info@concertcambodia.org).
     The form error message in main.js points to salin@concertcambodia.org.
   - Check which social accounts are still active.
   - Replace the temporary favicon and the hard-to-read header emblem once
     the owner sends the original logo.
5. **Small Web3Forms improvements**: give the volunteer form its own `subject`
   so it can be told apart from contact messages; make the fallback email
   consistent. Keep the key.
6. **Add new photos** from the owner (team photos for Salin, Nirann,
   Sary & Sophea; plus programme photos). Only photos of children the owner
   has permission to use.
7. **Later, optional**: 404 page, news/updates section, canonical tags,
   one shared header/footer instead of 8 copies.
