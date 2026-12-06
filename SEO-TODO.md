# SEO to-do list for Luali Pizza

Everything the website can't do on its own. Work through it top to bottom.

## 1. Facts and photos I still need from you

| What | Where it goes |
|---|---|
| **A wedding photo.** The wedding page is the only event page without one. Drop it into `images/` with a file name like the others (e.g. "Wedding at X Barn, Great Dunmow - 120 guests.jpg"). | "Why pizza works" on `wedding-pizza-catering.html` (`TODO` comment) |
| **A photo of you at work.** Couples and AI assistants both look for a real person behind the business. | `about.html` |
| **What was the Elm Farm event?** (wedding, party, corporate...). If it was a wedding, the photo can go on the wedding page. | Captions |
| **Naming Porsche.** The corporate page and events page say "Porsche event". Check you're happy to name them publicly, or I'll change it to "car club event". | `corporate-pizza-catering.html`, `privateevents.html` |
| **Town list.** The pages name Chelmsford, Braintree, Witham, Maldon, Great Dunmow, Colchester, Brentwood, Billericay, Basildon, Southend-on-Sea, Harlow and Saffron Walden, plus London. Remove any you don't want, or add the ones you do. | "Where we cater" on every event page |
| **Pizza trailer.** Tell me when it arrives so I can update "gazebo set-up" everywhere. | All event pages, `llms.txt` |
| **Reviews.** Once you have real ones (Google reviews or quotes customers have agreed to), I'll add them to the pages. | Event pages |
| **More photos over time.** Each new event photo with its file name saying event, place and guests. Once there are 6+, I'll add a gallery page. | Gallery |

## 2. Straight after the new pages go live

1. **Google Search Console** (https://search.google.com/search-console). Add `https://www.lualipizza.com` as a property (the "Domain" option covers www and non-www). Go to **Sitemaps** and submit `sitemap.xml`.
2. In Search Console use **URL Inspection → Request indexing** on each new page:
   - https://www.lualipizza.com/privateevents.html
   - https://www.lualipizza.com/wedding-pizza-catering.html
   - https://www.lualipizza.com/party-pizza-catering.html
   - https://www.lualipizza.com/corporate-pizza-catering.html
   - https://www.lualipizza.com/about.html
3. **Bing Webmaster Tools** (https://www.bing.com/webmasters). Import the site from Search Console and submit the sitemap. ChatGPT and Copilot search use Bing's index.
4. **Test the structured data** at https://search.google.com/test/rich-results with the homepage and each event page. It should find "Local business" / "Food establishment" on the homepage and "Breadcrumbs" on the others, with no errors.
5. **Check speed** at https://pagespeed.web.dev for the homepage and the wedding page (mobile). Send me anything under 90.

## 3. Google Business Profile

This drives the map results. Do it carefully.

- [ ] Set it up as a **service-area business**: you travel to customers, and your home address is **hidden**.
- [ ] Add **service areas**: Chelmsford, Braintree, Essex, London (and any key towns).
- [ ] **Primary category: Caterer.** Additional categories: Pizza restaurant and Pizza Takeout (only pick categories that are true for you).
- [ ] Business name exactly **Luali Pizza**. Never add keywords like "Luali Pizza – Wedding Catering Essex". That breaks Google's rules and can get the profile suspended.
- [ ] Phone exactly **07301 573 944**.
- [ ] Website: `https://www.lualipizza.com/`. If there's a separate booking/appointment link, use `https://www.lualipizza.com/privateevents.html`.
- [ ] Add **Services**: "Wedding pizza catering", "Birthday & party pizza catering", "Corporate pizza catering". Give each a short description (copy the intro from each page).
- [ ] Description: mention handmade Neapolitan pizza, Chelmsford, pop-ups Fri & Sat, and catering for weddings, parties and corporate events across Essex and London, 50+ guests.
- [ ] Upload **real photos**: the set-up, pizzas, you at work, events (with permission). Add new ones regularly.
- [ ] **Post weekly**: where you're popping up this weekend, an event you've just done, a new pizza.
- [ ] **Ask every event customer for a review** (send the review link the day after). **Reply to every review**, good or bad.

## 4. Other listings

Use **exactly** the same name (Luali Pizza), phone (07301 573 944) and website on all of them.

- [ ] **Bing Places** (https://www.bingplaces.com). You can import from Google Business Profile. ChatGPT uses Bing's local data.
- [ ] **Apple Business Connect** (https://businessconnect.apple.com). Apple Maps and Siri.
- [ ] **Add to Event** (addtoevent.co.uk)
- [ ] **Poptop** (poptop.uk.com)
- [ ] **Togather** (togather.com)
- [ ] **Eventsense** (eventsense.co.uk)
- [ ] **Bridebook** (bridebook.com)
- [ ] **Hitched** (hitched.co.uk)
- [ ] **Guides for Brides** (guidesforbrides.co.uk)
- [ ] **Yell** (yell.com)
- [ ] Ask local **wedding venues** you've worked with (or want to) to add Luali Pizza to their recommended suppliers page, with a link to `wedding-pizza-catering.html`.

## 5. Fix the food hygiene listing name

Your Food Standards Agency listing (https://ratings.food.gov.uk) shows **"Lualis Pizza"**. Ask your local council's food safety team (the council that inspected you) to correct it to **Luali Pizza**, so the name matches everywhere. Search engines and AI tools cross-check these listings.

## 6. Leftover files in the repo (optional clean-up)

- `netlify.toml` and `netlify/functions/` were for the old booking page's SumUp checkout. The site is hosted on GitHub Pages, so they don't run. Safe to delete when you're ready; tell me and I'll do it.
- `contact.html` just forwards to the events page and is hidden from Google. Fine to keep for old links.
