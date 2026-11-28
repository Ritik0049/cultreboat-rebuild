# Cultre Boat: About + Contact rebuild

Web Developer Assignment, Task 1

**Live site:** https://your-link.vercel.app/about
**Pages:** [About](https://cultreboat-rebuild.vercel.app/about) · [Contact](https://cultreboat-rebuild.vercel.app/contact)

## Why these two pages

About is where a potential client decides whether to trust the studio, and Contact is where they turn into a lead. Both had issues that could cost Cultre Boat enquiries, so these felt like the most useful pages to fix.

## What I changed

### Whole site
- Logo was three images read out as "First icon, Second icon, Last icon". It's now a proper text link.
- Removed the stray "1" at the top of every page.
- Nav shows which page you're on.
- Mobile menu opens full screen, closes with Esc, and stops the page scrolling behind it.
- Added a favicon and a share image for WhatsApp and LinkedIn previews.

### About
- Only the tagline was a heading before. Every section now has a real heading, so screen reader users can jump around the page.
- "50+ brands" had nothing behind it. Added client names from their own Social page as a scrolling strip, which pauses on hover and stays still for users who turn off motion.
- Process steps were numbered twice ("1. 01 Decode the brand"). Fixed.
- The three photos had the same alt text and no captions. Each one now has its own description and caption.
- Added a "Start a project" button at the top and a call to action at the end. Before, the only route to Contact was the nav.

### Contact
- Heading and office block appeared twice, and there was no main heading. Cleaned up.
- Labels stay visible while typing, and required fields are marked.
- Clear errors under each field, a "Sending..." state, and a thank-you message after sending.
- The form now actually sends an email (Server Action + Resend). It's checked on the server, has a spam trap, and hitting Reply goes straight to the person who filled it in.
- Social links show names instead of raw URLs.
- Added a short "What happens next" section so people know what to expect.

Lighthouse performance is 95 to 100 on both pages.

## Tech

- Next.js 16 (App Router) + TypeScript, since their current site looks to be built on Next.js
- Tailwind CSS v4, using their navy `#2a4862`, with the accent colour darkened to pass contrast checks
- next/font and next/image for fast loading
- Resend for the contact form emails
- Hosted on Vercel

`robots.txt` blocks search engines on purpose, so this demo copy doesn't compete with the real cultreboat.com.

## Run locally

```bash
npm install
npm run dev
```

For the contact form, add a `.env.local` file:

```
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=your@email.com
```

## Next steps if this were live

- Rebuild Design, PR and Social with proper case studies
- Verify the cultreboat.com domain in Resend so enquiries go to the team inbox
- Add a real reply time on the Contact page once the team confirms it
- Track form submissions in analytics
