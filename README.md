# Minnesota Down Payment Assistance Finder

A small educational page for looking up publicly described Minnesota down payment assistance programs.

Answer a few questions about where you want to buy, your household, and whether you are a first-time buyer. The page lists programs that may fit and links to each program’s own site so you can confirm the current rules.

This is not a loan application, a lender, or an offer of credit. It is not affiliated with any bank, lender, or government agency. Program names, amounts, income limits, and funding change often. Confirm eligibility and terms with the program administrator or a licensed housing counselor before you rely on them.

The home page is three steps: take a Home Stretch class, start the quiz, and get approved by a mortgage lender. That step texts Alex Carr (sms:6124773614) and links his Instagram. A Talk to Alex block lists Alex Carr, AVP, CRA Mortgage Loan Officer, Associated Bank, NMLS #2235708, cell/text 612-477-3614, and office 651-306-1775. The MN DPA Update stays on the Get DPA updates button. Results keep the quiz, add a small “Can be combined” badge, and list Minnesota Housing as one expandable card.

The newsletter form reads `ALERTS_FORM_ID` in `index.html`. Paste a new Formspree id there when it exists. Do not reuse `mvkkdapp` — that Formspree id was only for the old Real Estate Radio lead form and is not used on the site.

The Nov 14, 2026 HomeBuyer BINGO & Bites page is at `/bingo/`. It reads the same `programs.json` as the finder, so open and closed funding stays in one place.

Published with GitHub Pages from the root of `main`:

https://carralexander06.github.io/DPA-Finder-MN/

## Anywhere in Minnesota results and map

When someone picks **Anywhere in Minnesota**, the quiz checks every program against the places that program covers (each county or city it lists) instead of a blank location, so county and city programs show up. Results are split into **Funds available now**, **Limited or unconfirmed funds**, and a collapsed **Currently out of funds** list. Each result says where the home has to be. A **See it on a map** button opens a pop-up with a county map (inline SVG, no API keys) colored by status; tap a county or city dot for program, amount, status, and last-checked date. Code is in `anywhere-map.js`. Funding statuses in `programs.json` are untouched.

## Preview: map-first homepage (not published)

Branch `workshop/map-homepage` is a draft only. The home page leads with the same county map, opened on the Twin Cities, with a control for all of Minnesota. Green means funds available, amber means limited, and gray means no current local assistance. Tapping a place lists the programs that name it, then offers Find a class, Take the quiz (with that place preselected when the quiz has it), and Talk to a lender. Do not merge this branch.
