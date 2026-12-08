# The Nail Goddess: Acuity Setup Guide

Everything for Mickey's Acuity booking page. Her colors only: white, black, silver, gray.

## The graphics (in `exports/`)
Use the **.jpg** versions to upload. They're smaller and load faster on phones. The .png files are the full-quality originals.

| File | What it's for |
|---|---|
| **`Nail-Goddess-Acuity-Page.jpg`** | **The one to upload (about 1 MB, under Acuity's 1.5 MB limit):** welcome + policies in one image. `acuity-full-page.jpg` is a larger original. |
| `acuity-full-page.jpg` | Larger original: welcome + booking policies joined into one long image, ending with "Book Below". If Acuity rejects it as too large, use `acuity-full-page-small.jpg` |
| `header-banner.jpg` | Top banner/logo image on her Acuity scheduling page |
| `welcome.jpg` | "Meet your nail tech", her work, hours and contact. Goes at the top of her page instructions/description |
| `policies.jpg` | Booking policies with icon cards. Goes under the welcome graphic |
| `thank-you.jpg` | Square thank-you graphic. Use it on the confirmation page or email, or post it on Instagram |

## Steps in Acuity
Menu names can differ by plan and update. Look for these areas in her Acuity account:

1. **Branding / Appearance → Logo or header image:** upload `header-banner.jpg`.
2. **Colors:** set
   - Buttons / accent: **#0B0B0B** (black), button text white
   - Background: **#FFFFFF** (white) or **#F5F5F5** (soft gray)
   - Secondary / lines: **#8A8A8A** (gray)
   - Highlight: **#C0C0C0** (silver)
3. **Scheduling page instructions / description:** if the editor lets you insert images, add `Nail-Goddess-Acuity-Page.jpg` (or `welcome.jpg` and `policies.jpg` separately). Below them, paste the text in the next section. Clients who zoom or use screen readers can still read it, and it keeps the policies on the page if the editor doesn't allow images.
4. **Confirmation page / email (optional):** add `thank-you.jpg`.
5. Put her Acuity scheduling link in her Instagram bio.

## Paste-ready text

**Welcome to The Nail Goddess!**
Hi, I'm Mickey, a fully licensed specialist with 9 years of experience creating clean, long-lasting sets, from structured gel manicures and full acrylic sets to custom nail art, plus brow services. Every appointment is about healthy nails, precise detail, and leaving you feeling like a goddess. Thank you for booking with me!

**Hours**
Nails: Tuesday to Friday, 10:00 AM to 6:00 PM
Brows: Saturday & Monday, 9:00 AM to 5:00 PM

**Contact**
Phone: 561-562-9637
Instagram: @thenailgoddesss_
Location: Coral Springs, FL

**Booking Policies**
- **Cancellations & Rescheduling:** Please cancel or reschedule at least 24 hours before your appointment. Same-day cancellations or rescheduling are subject to a fee of 50% of the services booked.
- **New Client Deposit:** A $30 deposit per service is due at the time of booking for all new clients.
- **No Call / No Show:** No call, no-show appointments will be charged the full cost of the scheduled services, sent via invoice.
- **VIP Appointments:** Appointments before 10 AM or after 6 PM are an additional $30.
- **No Extra Guests:** No extra guests are allowed. Please come alone.
- **Current Nails On?** New clients with nails done by another nail tech, please book a soak-off as an add-on to your service.

*By booking, you agree to all policies. Thank you for understanding!*

## Editing the graphics later
The source designs are in `design/` (one HTML file per graphic, plus `styles.css`). To change text, edit the HTML and re-export with:

```bash
cd mentees/mickey-the-nail-goddess/design && node render.mjs 2
```
