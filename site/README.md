# Rie Artistry · Main website

A one-page website for rieartistry.com: services and prices, booking policies, About Cherie, training, and links to your Acuity booking page.

Plain HTML and CSS with a little JavaScript. No build step. Open `index.html` in a browser to preview it.

| File | What it is |
|---|---|
| `index.html` | The whole site |
| `images/` | Cherie's photos and lash and brow photos from the Acuity services |

## Design

- **Colors**, taken from the Rie Artistry Acuity page: cream `#FBF8F6`, oat `#F6F4F0`, blush `#F2D1DC`, rose `#E2A8B8`, butter `#F4E4A4`, black `#0B0B0B`.
- **Fonts** (Google Fonts): Bebas Neue for big headlines, Open Sans for text and labels, Pinyon Script for the script accents ("Rie", "Cherie").
- **Look**: tall condensed headlines, tiny spaced-out labels, pill buttons, numbered service rows, a blush marquee and a black training section.

## Booking

- The Book section shows your booking policies, a note asking clients to read them, and an **Open booking calendar** button that opens your Acuity page (rieartistry.as.me) in a new tab.
- Every service's ↗ button opens that exact service on Acuity in a new tab.
- Booking IDs come from your Acuity page (`owner=16016506`). **If you change a price or add a service in Acuity, update it in `index.html` too.** Search for the service name.

## "Help me decide what to book" quiz

The pink buttons (in the hero, under the service menu, above the booking calendar, and on the phone bar) open a short quiz. It asks 1 to 5 questions (lashes or brows, current set, look, timing, brow add-on) and matches the client to one exact service, with a "Book this" button and sometimes an "Also consider" option.

The questions, matches and service list are in the `QUIZ` section of the script at the bottom of `index.html`. If you change a price or add a service, update the `S` list there too.

## Things to update by hand

- **Prices and services:** the `SERVICES` section of `index.html`.
- **Hours and phone number:** the hero, the policies section, the footer, and the `application/ld+json` block in `<head>`.
- **Policies:** the `POLICIES` section. The text matches the policies on your Acuity page.

## Putting it on rieartistry.com

rieartistry.com currently points to a different site, the Lovable app connected to your Shopify store. Pointing the domain at this site replaces that one, including any shop links that depend on it.

The simplest hosts accept this folder as it is:

1. **Netlify Drop** (app.netlify.com/drop) or **Cloudflare Pages**: upload the `site` folder.
2. In the host's dashboard, add `rieartistry.com` as a custom domain and follow its DNS steps at your domain registrar.
