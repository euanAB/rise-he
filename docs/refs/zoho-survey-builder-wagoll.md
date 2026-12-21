# Zoho Survey builder WAGOLL

Live scan of the signed-in Zoho Survey builder on 21 Dec 2026. Nothing was published, sent, shared, or collected. One draft survey was created and left as a draft.

Account: Specialist Beauty Designs LTD, Zoho One `sbdlondon`, EU. Draft survey: `RISE WAGOLL survey - do not publish`, id `104119000000124001`, URL `https://survey.zoho.eu/survey/newui#/portal/20083386606/department/CyB8RT/survey/104119000000124001/buildersurvey`. Status after the walk: **draft**. SUMMARY still showed **PUBLISH NOW**. The existing `SBD London Order Review Form` (`104119000000016001`) was opened only and was not edited.

These notes are the WAGOLL for the RISE HE Flow Survey page editor. Live Zoho labels win over help docs. RISE keeps its own rules: Review, Approve, then Go live; only Flow Survey sends the survey link; graduates still see one question per screen and one question per WhatsApp message.

## Gate result

Zoho Survey is a page-by-page survey builder: left question types, centre pages, right page list, with logic on the page and the question. It is not a send journey. RISE Flow Survey keeps Setup and Goals first, keeps List and Map, adds Pages as the page-by-page editor, and shows Messages as the Klaviyo tree.

No plan change is required before the RISE build. Live Zoho stacks every page in the centre. RISE shows one open page at a time, because a page is how the analyst edits a section and the graduate still gets one question at a time.

## What was not done

- The existing Order Review Form was not edited.
- The draft was not published. PUBLISH collectors were viewed only. Public Link Create, email invites, SMS invites, website embed and unique URL generation were not clicked.
- No collector was created. No response was collected.
- PREVIEW was opened on the draft, then closed. No answer was submitted.
- Themes were viewed. Basic stayed Applied. No theme was changed.
- HUB INTEGRATE and CREATE were not clicked.
- Question Randomization was opened, then cancelled. Keep the same order stayed selected.
- Introduction Page CONFIGURE and Save and Continue Later ENABLE were listed. ENABLE was not used to turn save-and-continue on.

## Create

Create Survey → Create from scratch → SURVEY NAME / CATEGORY NAME / ADD TAG → CREATE.

The draft was named `RISE WAGOLL survey - do not publish`. Category was left unselected. CREATE later succeeded.

## Builder chrome

Left: SUMMARY, BUILDER, AUDIT LOGS. A draft has no RESPONSES or REPORTS yet.

Top: EDITOR, SETTINGS, THEMES, HUB, PUBLISH, Advanced Options, PREVIEW.

SUMMARY: Created on Dec 21, 2026. Modified on Dec 21, 2026. EDIT SURVEY. PUBLISH NOW. APPLIED THEME Basic. 2 Questions. 2 Pages.

AUDIT LOGS: Track all the activities associated with the survey. Export. Filter by user, date, and action. The walk recorded page create, question create, trash, restore, and page delete.

Advanced Options: Custom Variables, Scoring, Trigger Emails, Trigger Function, Share Survey, Send Copy, Transfer Survey, Export as PDF, Print Survey.

## Editor layout

Left QUESTION TYPES:

- Multiple Choice (One Answer / Many Answers)
- Dropdown (One Answer / Many Answers)
- Image Selection, Rating Scale, Star Rating, NPS, MaxDiff (Best-Worst Scaling), Slider Scale, Continuous Sum, Ranking, Boolean (Yes/No)
- Matrix Choice (One Answer / Many Answers), Matrix Rating Scale, Matrix Star Rating, Matrix Dropdown, Matrix Grid, Matrix Textbox
- Short Answer, Long Answer, Number, Email, Date/Time, Multiple Textboxes, Full Name, Contact Information
- Signature, File Upload, Heading/Description

QUESTION BANK: Template Gallery, Existing Surveys, Bulk Question Builder.

TRASHED ITEMS: Trash. Copy: Restore your questions and custom variables.

Centre: pages stacked in order. Empty page: “Drag and drop a question here OR Paste your questions here”.

Right: PAGES (n), P1, P2, +. Add Page opens Page Information.

Page ribbon: Page n, page title, Logic.

Page 1 menu with one page: Edit Page Info, Clone Page. With two or more pages: Edit Page Info, Clone Page, Move Page, Delete Page.

Page Information: Page title (max 100 characters), Page description (max 5000 characters), Insert Variable, CANCEL, SAVE or CREATE PAGE.

Move Page: choose the page, After, Select page, CANCEL, MOVE.

## Question editor

Opening a question type opens a right drawer. Tabs on Multiple Choice: Editor, Validation, Display Logic, Answer Display Logic. Short Answer: Editor, Validation, Display Logic.

Editor: rich text, Insert Variable, choices one per line, Individual Textboxes for Each Choice, Predefined Choices, Carry forward choices from previous questions, Add 'Other' field, Advanced options.

Insert Variable on this account: Javascript Snippet, Collector Name. No earlier-answer list appeared until a previous question existed.

Advanced options on Multiple Choice: Choice display format (Vertical 1 Column, Vertical 2 Columns, Vertical 3 Columns, Horizontal 1 Row), Change the order of choices, Prepopulate answer, Add 'Comments' field, Question hint.

Short Answer advanced fields seen in the accessibility tree: Textbox size, Prepopulate answer, Question hint, Data Privacy, Mark as Health Information (ePHI), Encrypt answer, Mark as Mandatory, Validate with predefined format, Validate with Javascript Snippet.

Question hover actions: Edit, Clone, Move, Display Logic, Move to Trash. Clone Question asks On page and After question, then CLONE.

Trash: Questions (n), EMPTY TRASH, Select all, CANCEL, RESTORE (n). A toast also offers UNDO after Move to Trash.

## Logic

Page Logic menu: Page Skip Logic, Question Randomization. Custom Variable Logic appeared in an earlier menu dump, then was not listed after the draft had no custom variables.

Page Skip Logic: “Redirect your respondents to specific pages based on their responses.” + Add Condition. Condition row: If / Select / Condition / Operand / skip to / Select Page. Default Flow: After this page, go to. Destinations seen: Go to next page (Default), Survey End Page, Disqualification Page, Page 2 : Example: Looking for a job. Saved condition read: If Example: what is your main activity? is equal to "Looking for a job" skip to "Page 2 : Example: Looking for a job". Default flow will continue if no conditions match.

Question Randomization: “Change the order of your questions to minimize selection bias.” Keep the same order. Change the order for every question. Change the order for selected questions.

Display Logic: Choose an option to display or hide this question. Always display this question. Never display this question. Display this question only if a certain condition is met. Hide this question only if a certain condition is met. Condition builder: C1, If, Select, Condition, Operand, + / ×, Copy condition from other questions. Select sources: previous questions, Custom Script, Javascript Snippet. After a source is chosen, Equal to and the answer list appear. Saved example: show the short answer only if Main activity Equal to Looking for a job. A logic mark then showed on that question.

Answer Display Logic: “You can display or hide the choices and comments field for this question based on the responses you received for the previous questions.” Add Logic.

Each page also shows: After this page, go to.

## Settings

Left: Variables, Header, Footer, Preferences, Languages, Introduction Page, Terms and Conditions, Timer, Save and Continue Later, Scoring, Quota (Survey Quota, Collector Quota, Conditional Quota), Document Merge, Survey End Page, Survey Over Quota Page, Survey Disqualification Page, Response Editing Restriction Page, IP Address Restriction Page, Closed Survey Page, Social Media Preview, Track.

Variables: Capture and store values from URLs or external sources. Create Variable.

Header: Survey logo, max 500 × 150. Published survey's title: Use survey name / Use specific text.

Footer: Customize your footer. Customized footer appears only in preview unless the plan is upgraded.

Preferences: Show progress bar, Show question numbers, Enable CAPTCHA, Show the Previous button, Skip the first page if all the questions are prepopulated. Rename Submit / Next / Previous / Continue Pop-up Survey button. Compliance. Enable Advanced Accessibility. Response Preferences. Enable sharable links.

Languages: Survey Languages, Add Survey Language, Response Languages.

Introduction Page: Click Configure to add an Introduction page.

Terms and Conditions: Click Configure to add terms and conditions.

Timer: Add a timer to manage the time spent on a survey or on each of its pages.

Save and Continue Later: Click Enable to let your users save the progress and come back later.

Scoring: Assign and calculate scores for responses.

Survey Quota: limit the number of responses.

Document Merge: formatted documents from responses.

Survey End Page: End page logic. Default end page: Zoho Survey's Thank You page, Show summary of responses, Show the submitted response, Custom message, Redirect to a new page.

Survey Disqualification Page, Over Quota, Response Editing Restriction, IP Address Restriction, Closed Survey Page: custom messages.

Social Media Preview: Title, Image, Description.

Track: Zoho SalesIQ, Google Analytics, Google Tag Manager, Facebook Pixel.

## Themes

Current Theme Basic. CUSTOMIZE BASIC THEME. Create Your Own Theme. My themes / Customizable. Basic Applied. Indigo, Emerald, Graphite, Tangerine, Cornflower, Plain.

## HUB

Set Up Response Actions. Integrations: Zoho CRM, Zoho Recruit, Zoho Sheet, Zoho Desk, Google Sheets, HubSpot, Zapier, Microsoft Teams Notification, Power BI Streaming Dataset, Pipedream, Integrately.

Triggers: Trigger Emails, Trigger SMS, Trigger Function, Webhook.

## PUBLISH

Create Collector based on your audience. Collectors act as funnels to categorise your responses.

Public access: Public Link, Buy Responses, Offline Devices.

Private audience: Email Invites by Zoho Survey, Email Invites by Zoho Services, Email Invites by Other Service, SMS Invites by Zoho Survey, Website Embed, Unique URL Generation, Organisation Invites.

## PREVIEW

Overlay: device sizes, Options, page picker, REVIEW, Close. Page 1 showed the page title, description, the Main activity question, and Next. Zoho preview is page-by-page, with every question on that page.

## Draft walked

1. Created the draft from scratch.
2. Added Multiple Choice (One Answer): `Example: what is your main activity?` with Employed / In education / Looking for a job.
3. Renamed Page 1 to `Example: Main activity`. Description: `Example data - do not publish`.
4. Added Page 2 `Example: Looking for a job`.
5. Added Short Answer: `Example: what kind of job are you looking for?` with display logic: show only if Main activity is Looking for a job.
6. Saved Page Skip Logic: if Main activity is Looking for a job, skip to Page 2.
7. Opened Question Randomization, then cancelled.
8. Cloned the short answer, moved the clone to Trash, restored it, then trashed the extra copy.
9. Cloned Page 2, then deleted the clone.
10. Walked SETTINGS, THEMES, HUB, PUBLISH, PREVIEW, SUMMARY, AUDIT LOGS.
11. Left the draft unpublished. Two pages and two questions remain.

## What RISE HE should copy

- Pages as the analyst’s section editor: left question types and the regulation bank, centre the open page, right page list.
- Add page, rename, clone, reorder, delete.
- Click a question to edit wording, answers, tag, and where each answer goes.
- Page skip: each Main activity answer opens its pathway page, then Reflection, then Closing.
- Question display logic in plain English, for example Skills reason only when Using what I learned is 3–5.
- Piping of earlier answers and known profile fields.
- Insert variable for `{first_name}`, `{course_name}`, `{university_short}`, `{activity}`.
- Preview before any send. Nothing on the builder sends.

## What RISE HE should adapt

- Keep Setup guide and Goals first. After Goals, Flow is the workspace.
- Keep List and Map. Pages is a third Questions view of the same graph.
- A page is how the analyst edits a section. The graduate still gets one question per branded-page screen and one question per WhatsApp message.
- Option order stays the same on every channel.
- Each question editor shows Hosted page, WhatsApp, email, and SMS. SMS stays off unless that university has switched it on. WhatsApp format follows §11A.2.
- Survey logic stays the readable list of the same graph.
- Messages stays the Klaviyo tree: left Actions, centre flow, right settings, Alerts, History, one-graduate Preview.
- Review still blocks unconnected answers, unreachable questions, and dead ends.
- A skipped mandatory question is not required, matching current completion rules.
- HE wording review stays required before go live. Quiet hours stay 21:00–08:00.
- One graph per Flow Survey id.

## What RISE HE should leave out

- Public links, social, QR as the main send, Buy Responses, website embed as the send path.
- Randomising questions or answers.
- JavaScript conditions, Custom Script, Javascript Snippet validation.
- Disqualification, quotas, CAPTCHA, IP restriction, timer as a survey gate.
- File upload, signature, NPS, image selection, matrix grids.
- Auto-translating locked HE wording.
- Zoho theme colours.
- Publishing without Review.
- HUB integrations and response triggers as a send path.
- Zoho branding.

## Screenshots from this scan

Saved under the Cursor browser screenshots folder for this session, including the draft builder, question editor, page information, two pages, display logic, page skip, randomization, settings, themes, HUB, PUBLISH, preview, clone, trash, and restore.
