# funguylabs.com project brief

## Purpose

Sell the domain funguylabs.com to a broad audience. Visitors should immediately see that the domain is available and be able to ask a question or make an offer on the same page.

## Approved direction

Use mock-up 13, Underlined, from the Spore Wave series. Keep the midnight navy background, bold white lowercase name, cyan dot, underlined fields, cyan button and blue-violet particle wave. Use two form columns on wide screens and one on phones. Keep the name on one line and allow vertical scrolling on short screens.

## Preview and edit

1. If you received a ZIP file, right-click it in Windows and choose **Extract All**.
2. Double-click **index.html** in the extracted folder to preview the page in Chrome or Edge. Keep the other files and the assets folder beside it.
3. To edit, open VS Code, choose **File → Open Folder** and select the folder containing **index.html**. Save your change and refresh the browser.

The site uses plain HTML, CSS and JavaScript. A browser is the only requirement. The local environment has Chrome, Edge, VS Code and Git. No extensions, package installation, server or build command are necessary.

- **index.html** contains the page text, form fields, email address and Google tag.
- **styles.css** controls spacing, fonts, colors and responsive layout. The wave uses only the bottom portion of the supplied mock-up. The heading, fields and button are real HTML.
- **offer.js** validates entries, prepares the email and provides a copy option.
- **assets/** contains the original artwork, the locally hosted Outfit font and its license.

## Buyer inquiries

The buyer provides a name, a valid email address and either an offer or a message. Offers can include a currency. No set price or default currency has been chosen.

**Make an offer** opens an email draft addressed to **info@funguylabs.com**. The buyer reviews it and presses **Send** in their email app. For webmail or long messages, the page provides a copy option. The site cannot confirm delivery. Automatic delivery would require a mail service or server, outside this phase.

To test without sending an email, enter sample details, select **Make an offer**, check the recipient and draft, then discard it. Before launch, verify that the inbox receives a real test email.

## Analytics

The supplied Google Tag Manager container `GTM-NTMGCFFN` loads on funguylabs.com and www.funguylabs.com. Local previews skip tracking. The published container targets GA4 property stream `G-5NMHS9H57H`. The site does not put form values into the analytics data layer. A form interaction cannot establish that an email was sent.

Once the site is live, visit the public page and check **Reports → Realtime** in Google Analytics. Review the [Google Analytics setup guide](https://support.google.com/tagmanager/answer/9442095?hl=en) if the visit does not appear.

## Scope and handoff

Keep this a single static page. Accounts, a database, a CMS, a custom API, Docker and hosting setup are outside this phase. Local Git is initialized on main. GitHub and publishing are deferred. For future deployment, the website files are index.html, styles.css, offer.js and the assets folder. Keep this brief and Git metadata private.
