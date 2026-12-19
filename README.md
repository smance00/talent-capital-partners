# Talent Capital Partners

This static website is ready for review as extracted files. The original ZIP in the repository is retained as a backup. The December 9 archive is combined with the latest saved December 16 Events / Good Company Club design (Compact Cards). Confirm the merged site is the intended live version before deployment.

## Newsletter
All pages use the official Substack signup embed, with a responsive width and direct subscription link. The footer also links to Substack, and the Journal includes a link to the latest newsletters. Publish new newsletters directly on Substack; the existing native Journal article cards are still static and will not automatically update. No SMTP endpoint or private API key is needed for the newsletter form.

## Events
The original approved December 16 layout, green/yellow/sage palette, signature illustration and notched cards are preserved. The ivory pancake artwork is shown only within the four notched upcoming event cards; the name and in-person wording are updated. The exact location is pending.
Visit events.html. Header and footer navigation link to Events throughout the website, and the homepage features The Good Company Club. The Events page includes the January 2027 Saturday Social cards, in-person attendance details, filters and member orientation. Registration destinations have not been provided: add verified links by date to the config.registration mapping near the end of events.html, then test the registration flow. The past-events archive and member orientation are not yet launched.

## Forms
Navigation, resource search and filtering work without a server. The contact form validates inputs but cannot deliver messages until an HTTPS contact form endpoint is configured in assets/config.js. Set up a provider accepting FormData/JSON and CORS, then test delivery. Never put private API keys in public site code.

## Deployment and review
The source has no build step. If using GitHub Pages, confirm the correct source and custom domain configuration before publishing. Check each page on desktop and mobile, verify the embed loads and complete a consent-based test subscription. The live site has not been changed.

## Content
Article copy is editorial draft material. Workplace image is illustrative; founder portrait is AI-generated and approved. All images are local or inline SVG.

