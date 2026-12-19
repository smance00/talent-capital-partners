# Talent Capital Partners

This static website is ready for review as extracted files. The original ZIP in the repository is retained as a backup. Before deployment, confirm that this December 9 archive is the latest site; it does not include the newer Events / Good Company Club pages.

## Newsletter
All pages use the official Substack signup embed, with a responsive width and direct subscription link. The footer also links to Substack, and the Journal includes a link to the latest newsletters. Publish new newsletters directly on Substack; the existing native Journal article cards are still static and will not automatically update. No SMTP endpoint or private API key is needed for the newsletter form.

## Forms
Navigation, resource search and filtering work without a server. The contact form validates inputs but cannot deliver messages until an HTTPS contact form endpoint is configured in assets/config.js. Set up a provider accepting FormData/JSON and CORS, then test delivery. Never put private API keys in public site code.

## Deployment and review
The source has no build step. If using GitHub Pages, confirm the correct source and custom domain configuration before publishing. Check each page on desktop and mobile, verify the embed loads and complete a consent-based test subscription. The live site has not been changed.

## Content
Article copy is editorial draft material. Workplace image is illustrative; founder portrait is AI-generated and approved. All images are local or inline SVG.
