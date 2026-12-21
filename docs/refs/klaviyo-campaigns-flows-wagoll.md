# Klaviyo Campaigns and Flows WAGOLL

Live scan of the signed-in Klaviyo account on 20 Dec 2026. Nothing was sent, scheduled, published, or turned live. One draft flow was created and left as a draft.

Account: SPECIALIST BEAUTY DESIGNS. Draft flow: `RISE WAGOLL draft - do not send`, id `UbBNys`, URL `https://www.klaviyo.com/flow/UbBNys/edit`. Status after the walk: **Draft**.

These notes are the WAGOLL for RISE HE Campaigns and Flows layout, menus and end-to-end structure. RISE keeps its own rules: Review, Approve, then Go live; only Flow Survey sends the survey link; no Klaviyo branding, revenue, A/B, tags or folders.

## Gate result

The scan matches the locked product split. Campaigns in Klaviyo are omnichannel sends with paths, audiences and follow-ups. Flows are triggered sequences with a canvas, delays, splits and messages. Neither tool is a survey. RISE Flow Survey stays the current check-in builder, moved under Flows → Flow Survey.

No plan change is required before the RISE build.

## What was not done

- No campaign was created. Create campaign Continue was not clicked.
- No message was scheduled or sent.
- No flow was turned Manual or Live. Update status was not used to change status.
- Add past profiles was not clicked.
- Send email previews was not clicked.
- Review and turn on was opened on an existing flow, then cancelled. Save was not clicked.
- Audience editor was exited without Save and return.

## Campaigns

### List

URL: `/omnicampaigns`. Calendar is a separate sidebar item at `/calendar`.

Header: Options (Export analytics, Email trends, Smart Send Time report), View library, Create folder, Create campaign.

Ideas row, then Campaign performance / View benchmarks.

Filters: search, date range, Audience, Channels (Email, Text message, Push, WhatsApp), Status (Sent, Sending, Scheduled, Draft, Canceled), Tags, A/B test, Archived, More filters, Conversion metric, List settings (Last updated, Type, Status, Send date, Open rate, Click rate, Conversion metric, Always show upcoming campaigns).

Columns: Campaign, Type, Status, Send date, Open rate, Click rate, Placed Order. Expandable rows show child messages. Status can read `1 of 2 sent`.

Row actions: Add to Composer, View performance, View campaign, Clone, Edit details, Copy ID, Archive, Move to folder.

Last 30 days on this account showed six campaigns, including omnichannel and email-only sends.

### Create

Drawer: Ideas to try, Describe your campaign, default dated name, Omnichannel vs Single channel, Continue. Continue was not clicked.

Library `/campaigns/library`: pre-built drafts by goal and channel, plus Build your own.

Calendar: week view, filters, Create campaign.

### Omnichannel canvas

Example: XMAS CUTOFF, two paths.

- Path = one audience, with estimated recipient count.
- Date columns across the canvas.
- Add path. Path actions: clone, move, delete.
- Zoom.
- Message menu: Schedule, Edit content, Preview content, View details, Clone, Add a follow-up message, Copy ID, Delete. Schedule was not clicked.
- Add message: Email, Text message, Push, WhatsApp. No message was added.

Message panel tabs: Message / Settings / Review.

- Message: send date and time, preview, Edit.
- Settings: name, tags, audience filter, countries, Smart Sending, UTM.
- Review groups: Billing, Recipients, Tracking, Message. Errors block schedule.

Campaign settings: Sending (timezone, exit on convert; locked after schedule) and Details (name, description, calendar color).

Audience editor: Name, Send to, Don’t send to, estimated recipients, campaign settings summary, Exit / Save and return.

Performance overlay: placed order value and rate, revenue per recipient, open, click, total recipients, View all, per-message metrics.

### Report

`/omnicampaigns/{id}/reports/overview`: revenue, engagement and deliverability totals, channel table, engagement chart, deliverability, message performance, View campaign.

## Flows

### List

URL: `/flows?page=1`.

Header: Options (Export analytics), Create folder, View List / Analytics, Create flow.

Filters: search, Status (Live, Manual, Draft), Tags, Has email sender alerts, Archived and deleted, Metric period, More filters, Conversion metric.

Columns: Flow, Type, Status, Last updated, Revenue, Revenue per recipient, Actions.

Row actions: Add to Composer, Edit details, Clone, Copy ID, Archive, Move to folder, Delete.

Analytics view `/flows/analytics`: Flows, Date range, Comparison period, Conversion metric, More filters, Audience, Channel; breakdown Flow vs Channel; Export to CSV; Top flow performance over time.

### Create

`/flows/create`: Build your own, Ideas, Create flow with Composer, search, Integration, Channel, starter library by goal.

Build your own dialog: Name, Tags, Create with Composer, Create manually.

Trigger cannot be changed after save. Confirm copy: “You can not change your trigger after you save it.”

Trigger select tabs: Recommended / Your metrics / All triggers. Recommended included Checkout started, Added to list, Viewed product, Placed order, Added to cart, Added to segment, Date property. All triggers: Added to list, Added to segment, Metric, Date property, Price drop.

### Canvas

Left Actions: Email, Text message, WhatsApp, Form, Customer hub. Data: Property update, List update, Internal alert, Webhook. Logic: Time delay, Split.

Centre tree with `+` and drag handles. Right settings. Zoom. Minimap.

Header: Flow options (Edit details, Copy ID, Hide mini-map, Product feedback), Show analytics, View flow history (Versions / Changelog), View alerts (Active / Dismissed), Preview, Audit flow, Review and turn on.

Trigger panel: metric or list, re-entry (No re-entry / Allow re-entry / Allow re-entry after a time period), Trigger filters, Profile filters.

Time delay: number, unit, Delay until a specific time of day, Delay until specific days of the week.

Split: named split, up to 20 paths, Path #1 checked first, Everyone else last. Path details: name, performance, Add filter. Filter conditions seen:

- If someone can or cannot receive messages
- What someone has done (or not done)
- Someone's proximity to a location
- If someone is in or not in a list
- If someone is or is not within the EU (GDPR)
- Properties about someone
- Predictive analytics about someone
- A random sample of people

Email step: name, Status Draft, subject, preview text, sender, template, Skip recently emailed profiles, UTM, additional filters. Card options: Edit, Clone, Copy link, Delete. Status dropdown stays disabled while the flow is Draft.

Preview: search profiles, sample profiles, walk the path that profile would take. Header shows Previewing and Exit preview. Send email previews was not used.

Analytics overlay on a live flow: open / click / placed order, Waiting, Review, Delivered, Skipped, Last 30 days.

Canvas options: Zoom in / out, Find, Back to top, Show grid, Center on selection.

Message status on a flow: Draft / Manual / Live.

## Draft flow walked

1. Create manually. Name `RISE WAGOLL draft - do not send`.
2. Trigger: Added to list INTERNAL. Confirm and save.
3. Time delay: Wait 1 day.
4. Split #1 with Path #1 and Everyone else. Path criteria opened, then cancelled without saving a filter.
5. Draft Email #1 on Everyone else. Template not selected. Status stayed Draft.
6. Preview opened on a sample profile. The profile showed Enters. Exit preview.
7. Flow left Draft. Nothing sent.

## What RISE HE should copy

Campaigns:

- List plus Calendar, search, filters, status, row actions.
- Create with name, Omnichannel vs Single message.
- Canvas of paths, one audience per path, Don’t send to, date columns, Add path, clone / move / delete.
- Message editor, preview, settings, follow-ups, Review.
- Send report: delivered, clicked, failed, opted out. Recipient activity, link activity, deliverability.

Flows:

- List with search, status, trigger, channels, last updated, entered.
- Create from blank or a starter library.
- Canvas: left Actions, centre tree, `+` or drag, right settings, zoom, minimap, Alerts, History, Preview.
- Trigger, filters rechecked before each step, delays, splits with Otherwise, messages.
- Draft stays draft until Review. Preview walks one named example graduate. Nothing is sent from Preview.

## What RISE HE should adapt

- Flow Survey is the selling product. It keeps the current check-in builder, reports, resume, HE wording review and cost range. It is not a Klaviyo campaign.
- Campaigns and Flows never include the survey link. A Flow may Start or Chase a Flow Survey. The Flow Survey then sends its own invite, reminder and resume messages.
- Campaign purpose is required. Send only where purpose, consent, suppression and quiet hours allow.
- Review, Approve, then Go live, role-gated. Klaviyo’s Live / Manual / Review and turn on is not copied.
- Outcome figures follow Flow Survey. A Campaign click never creates an answer.
- Channels are WhatsApp, Email, Branded page, and SMS only when that university has SMS on.
- Flow actions add careers work: Phone-assist, Assign adviser, Internal alert, Recalculate support light, Start Flow Survey, Chase Flow Survey.
- Triggers for RISE: added to a list, Campaign clicked or not clicked, Jisc date approaching.
- Caps for this demo: omnichannel Campaigns up to 5 paths and 12 messages.
- Starters: Flow Survey = the four current check-ins. Campaigns = Recruitment drop-in and Event reminder. Flows = Jisc date approaching and Campaign clicked, no reply.
- Cost is labelled example planning figures. £0.65 stays a planning allowance, not a tariff.

## What RISE HE should leave out

- Klaviyo branding, Composer as a product name, revenue, placed order, A/B tests, tags, folders.
- Push, Form, Customer hub, Webhook, Property update, List update, geofence, predictive analytics.
- Send now, Schedule without Review, Live without Approve.
- Survey answers on Campaigns or Flows.
- `/careers/flow` stays Call routing.

## Screenshots from this scan

Saved under the Cursor browser screenshots folder for this session, including campaigns list, omnichannel canvas, message panel, Review, audience editor, campaign report, create drawer, library, calendar, flows list, existing flow canvas, create flow, draft trigger, delay, split, email and preview.
