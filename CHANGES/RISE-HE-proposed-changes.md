# RISE HE proposed changes
Combined record of the 31 proposed changes from the 22 December 2026 review meeting, with the discussion context, what needs changing, and the screen that was showing at the time.
Source: [Meeting - 12/22/2026](https://app.clickup.com/4569187/artifact/4be33-19272)
ClickUp Brain could not return the artifact's own body: it reported content: null, no archived source, and no comments. The artifact view belongs to ClickUp Doc 4be33-19252 'Meeting - 12/22/2026', and a comment on that doc's page announced the artifact at the same minute the notes were created (22 Dec 2026, 00:32 GMT). The proposed changes below were therefore extracted from that meeting doc page (4be33-36832): AI overview, key topics, next steps, full transcript, and the 'Chat History' section holding Mohammed's Loom link and Teams chat messages. They have NOT been checked against the artifact's rendered content.
Review meeting (22 Dec 2026) between Mohammed Yakub and SBD LONDON on the RISE HE university careers / graduate-outcomes platform: student hosted survey and hub, graduate sign-up, campaign setup and navigation, flow-survey builder, analytics, and the traffic-light page. Mohammed asked SBD to implement the AI-captured meeting changes plus his earlier Loom and Teams chat suggestions before he reviews again. Detailed page-by-page feedback from Mohammed is deferred until then.
The same record is in `proposed-changes.json`. Images are in `screenshots/`.

## C01. Student hub – graduation label
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:13:15

**Proposed change:** Don't label graduates 'Class of 2025' (calendar year). Show the graduation month and year (e.g. 'May 2025 graduate') or the academic year (e.g. '24-25').

**Context:** Mohammed: HE staff use academic-year language (1 Aug–31 Jul), so July 2025 falls in 2024-25; 'class of 2025' is secondary-school language. SBD suggested 'May 2025 graduate'.

**Current state:** The student hub shows 'Class of 2025'.

**What needs changing:** Replace the calendar-year 'Class of 20XX' label with either month + year of graduation or the academic year. Make it configurable per university if needed.

**What was on screen:** Student hub preview, phone mock-up on My account: the profile card is headed 'Class of 2025', with course and personal details below.

**Where this came from:** Transcript ~Mohammed 'I wouldn't put class of 2025'; Key Topics 'Graduation and course display'

![C01 on screen](screenshots/meeting-00-13-20.png)

![C01 on screen](screenshots/meeting-00-13-40.png)

## C02. Student hub – course display
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:15:21

**Proposed change:** Show the course that the Graduate Outcomes survey relates to. Normally that's the latest course, but keep an undergraduate course visible while its GO survey is still outstanding, even if the graduate has since finished a master's.

**Context:** Mohammed: 'the last course is the one that matters… That's the one that the Graduate Outcome Survey will be regarding', but an undergraduate course should stay visible while its survey is outstanding. The 15-month GO clock relates to the relevant course. SBD also suggested showing course status and expected/completed graduation dates.

**Current state:** One course is listed under the student's name.

**What needs changing:** Work out which course is shown from the GO survey the graduate still owes, not just the most recent course. Optionally add course status and expected/completed graduation date.

**What was on screen:** Student hub preview, phone mock-up on My account, showing the profile with course/school details.

**Where this came from:** Transcript; Key Topics 'Graduation and course display'

![C02 on screen](screenshots/meeting-00-15-05.png)

![C02 on screen](screenshots/meeting-00-15-40.png)

![C02 on screen](screenshots/meeting-00-16-40.png)

## C03. Student hub – jobs
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:12:04

**Proposed change:** Don't add a jobs integration to the hub for now.

**Context:** Mohammed: job boards like Indeed list far more jobs, so a jobs section would be 'performative'. SBD agreed it isn't worth integrating.

**Current state:** Jobs came up in the hub demo.

**What needs changing:** Leave jobs out of the hub (decision: no change or no new feature).

**What was on screen:** Student hub preview, phone mock-up on the 'Careers Hub' (My tasks) page, listing jobs/events/appointments/CV items and a Careers Hub tab in the bottom navigation.

**Where this came from:** Key Topics 'Jobs integration' (Decision)

![C03 on screen](screenshots/meeting-00-12-15.png)

![C03 on screen](screenshots/meeting-00-12-30.png)

## C04. Student hub – careers platform link
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:07:43

**Proposed change:** Later, once the careers platform exists, link graduates from the survey/hub to the careers tool that matches their diagnosis.

**Context:** Mohammed: 'once we have the careers platform, this should then have a link to a tool that they're diagnosed with.'

**Current state:** The demo has chat access via 'message Jazz'.

**What needs changing:** Future item: add a diagnosis-based link to the careers platform. Not for this round.

**What was on screen:** Student hub preview, phone mock-up on the survey 'Thank you, Alex' completion page with 'Message Jazz' and 'Back to my tasks' buttons; then the WhatsApp-style chat with the careers adviser.

**Where this came from:** Transcript; Key Topics 'Student survey and hosted-page experience'

![C04 on screen](screenshots/meeting-00-07-40.png)

![C04 on screen](screenshots/meeting-00-08-05.png)

![C04 on screen](screenshots/meeting-00-08-10.png)

## C05. Graduate sign-up / identity verification
- Screenshot status: Screen was up, but the detail was spoken or off-screen
- Discussed at: 00:17:23

**Proposed change:** Make it easier for graduates to get onto the platform. Ideas discussed: (a) ask for both student email and personal email at first sign-up; (b) let graduates self-verify with known identifiers (student ID, surname, date of birth, possibly postcode, phone digits) and then add a personal email; (c) send a unique, profile-linked invite link that asks the graduate to confirm their mobile number, then creates a personal-email account and signs them in.

**Context:** Graduates who never added a personal email have to ask the careers team for an account. Mohammed raised impersonation and university security concerns and suggested photo ID as a last resort. SBD preferred frictionless checks without photos. 2FA/MFA would come later. The meeting notes say the verification details remain unresolved.

**Current state:** Graduates without a personal email on file must request an account through the careers team.

**What needs changing:** Design and build a graduate self-service sign-up/verification flow. Next step recorded: 'SBD LONDON: Work on the student mobile sign-up version.' Which verification method to use is still undecided.

**What was on screen:** Student hub preview, phone mock-up on the My account page (profile 'Alex Morgan', 'Add personal email' button); the page stayed on this view through the discussion. No sign-up or verification screen was shown; the access ideas were discussed verbally.

**Where this came from:** Transcript; Key Topics 'Graduate access and identity verification'; Next Steps

![C05 on screen](screenshots/meeting-00-17-40.png)

![C05 on screen](screenshots/meeting-00-19-40.png)

![C05 on screen](screenshots/meeting-00-20-05.png)

![C05 on screen](screenshots/meeting-00-21-30.png)

## C06. University branding – button colour
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:08:45

**Proposed change:** Check that the 'button colour' brand setting actually changes buttons in the preview.

**Context:** Changing the heading colour worked. When they changed the button colour they couldn't find a button that changed. SBD: 'it's just a preview'.

**Current state:** Brand settings offer heading colour and button colour. The button colour's effect wasn't visible.

**What needs changing:** Verify that button colour applies to buttons in the student preview, and fix it if it doesn't. This is an observation, not an explicit change request.

**What was on screen:** Brand settings panel (heading colour, button colour) beside the Student Hub phone preview. Heading colour changed to purple at 00:10:12.

**Where this came from:** Transcript; Key Topics 'University branding and student hub'

![C06 on screen](screenshots/meeting-00-09-20.png)

![C06 on screen](screenshots/meeting-00-09-50.png)

![C06 on screen](screenshots/meeting-00-10-12.png)

## C07. Campaign setup – new vs follow-up
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:24:37

**Proposed change:** Use different setup interfaces for a brand-new campaign (e.g. first survey of all students) and a follow-up campaign to a population that has already been surveyed.

**Context:** Mohammed: 'there should be a difference between the interface for setting up a brand new campaign and following up on… an existing surveyed population.'

**Current state:** One audience setup page is used for both.

**What needs changing:** Add a new-campaign vs follow-up choice or mode, and adapt the audience step to match.

**What was on screen:** Campaign audience setup page ('Send to', lists, 'Only these subjects', red/amber/green filters) for a new campaign.

**Where this came from:** Transcript; Key Topics 'Campaign audience and channel setup'

![C07 on screen](screenshots/meeting-00-23-45.png)

![C07 on screen](screenshots/meeting-00-24-20.png)

![C07 on screen](screenshots/meeting-00-24-40.png)

## C08. Campaign setup – RAG info by audience
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:25:30

**Proposed change:** Only show red/amber/green information for an audience that has already been surveyed. Hide it for lists that haven't been surveyed.

**Context:** Mohammed: 'If it's a list that's already been surveyed, then it'll show this stuff. If it's a list that's not been surveyed, then it won't show… red, amber, green.'

**Current state:** Not stated precisely.

**What needs changing:** Show or hide RAG breakdowns in audience selection depending on whether the selected list has survey results.

**What was on screen:** Campaign audience setup page, with the red/amber/green support-light filters visible.

**Where this came from:** Transcript; Key Topics 'Campaign audience and channel setup'

![C08 on screen](screenshots/meeting-00-24-40.png)

![C08 on screen](screenshots/meeting-00-26-00.png)

## C09. Campaign setup – channel selection
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:26:39

**Proposed change:** Replace the channel dropdown ('any channel', 'only WhatsApp and hosted page', etc.) with tick boxes: WhatsApp, Email, SMS, Hosted page. Hosted page is mandatory, so it's pre-ticked and greyed out. Also add more information on the pros and cons of each channel.

**Context:** Mohammed found the channel options confusing: 'I would change this to a whole tick box… hosted page would be grayed out tick box because that's mandatory.'

**Current state:** Channel is chosen from combined options such as 'any channel'.

**What needs changing:** Build multi-select channel checkboxes with Hosted page locked on, and add pros/cons help text per channel.

**What was on screen:** Campaign audience setup page showing the 'Can receive' channel dropdown (any channel / WhatsApp / email etc.).

**Where this came from:** Transcript; Key Topics 'Campaign audience and channel setup'

![C09 on screen](screenshots/meeting-00-26-00.png)

![C09 on screen](screenshots/meeting-00-27-30.png)

## C10. Campaign setup – audience inclusion/exclusion
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:27:14

**Proposed change:** For red/amber/green, let users tick which groups to INCLUDE (multi-select) instead of excluding groups. Keep subject EXCLUSION, because there are many subjects. Keep the exclusion-list upload.

**Context:** Mohammed: 'for red, amber, green, there's no need to exclude them when you can just include the ones you want… The subject's a bit different because there's so many subjects, it'd be easier to exclude a subject.'

**Current state:** An exclusion-list upload was demonstrated, along with exclude options.

**What needs changing:** Change the RAG audience filter to multi-select inclusion. Keep subject exclusion and the exclusion-list upload.

**What was on screen:** Campaign audience setup page showing the 'Don't send to' exclusions (suppressed lists, 'Also leave out these lists') and subject exclusions.

**Where this came from:** Transcript; Key Topics 'Campaign audience and channel setup'

![C10 on screen](screenshots/meeting-00-27-30.png)

![C10 on screen](screenshots/meeting-00-28-10.png)

## C11. Home / AI start page – direct navigation
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:28:57

**Proposed change:** Replace the AI-chat start options with direct links to the relevant pages: 'Plan a check-in campaign' (wording may change), 'View the results of a completed campaign', and possibly 'Find students who need support'. Drop 'Draft outreach messages' as a separate option, because outreach sits under campaign. The campaign entry can then offer two big buttons: check-in campaign or simple outreach message.

**Context:** Mohammed: 'rather than start an AI chat, I'd want them to go directly to the page… this just is a lot of words and nothing's done.' AI stays available through the existing text box for questions like 'I'm struggling to understand something'.

**Current state:** The start page shows 4 options that begin an AI chat.

**What needs changing:** Turn the start-page options into direct navigation buttons to campaign creation, completed-campaign results and students needing support. Remove the separate draft-outreach option. Add the check-in vs outreach choice inside campaign creation.

**What was on screen:** Home / AI start page 'How can I help today, Euan?' with four option cards (including plan a check-in campaign, find who needs support, draft outreach) and a chat box.

**Where this came from:** Transcript; Key Topics 'Direct navigation and AI assistance'

![C11 on screen](screenshots/meeting-00-29-20.png)

## C12. Campaigns list – follow-up
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:45:41

**Proposed change:** Give each campaign a follow-up option (e.g. 'follow-up campaign' / 'follow-up questions') that leads into creating a campaign.

**Context:** Mohammed: 'we should have like a follow-up for each one. You can have like a follow-up campaign… and then it leads them to create a campaign.'

**Current state:** Campaigns have 'Continue setup'.

**What needs changing:** Add a follow-up action on each (completed) campaign that starts a follow-up campaign for that population.

**What was on screen:** Campaigns list: campaign performance summary and table of campaigns with 'Continue setup' / 'View campaign' / 'More' actions.

**Where this came from:** Transcript

![C12 on screen](screenshots/meeting-00-45-52.png)

![C12 on screen](screenshots/meeting-00-46-00.png)

## C13. Navigation – Flows / Flow Surveys / Campaigns
- Screenshot status: Screen was up, but the detail was spoken or off-screen
- Discussed at: 00:57:02

**Proposed change:** Simplify the confusing split between Flows, Flow Surveys and Campaigns. Mohammed proposed one 'Outreach' tab where the user chooses 'send a survey' or 'send a one-off message'. Mohammed also suggested rewording 'campaigns'. SBD wants to merge Flows and Flow Surveys into one.

**Context:** Both found it confusing. Mohammed: 'Right now you've given them 2 places to go to and they don't know… which one's the right one.' SBD: 'I'll try and make it a bit simpler.' No exact design was chosen.

**Current state:** Separate Flows, Surveys and Campaigns areas.

**What needs changing:** Redesign the outreach navigation into a single entry point with a survey vs one-off message choice (proposal). Final design not agreed.

**What was on screen:** Campaign setup 'Goals' step; the left sidebar shows the separate Home, Flows, Flow Surveys and Campaigns entries. 00:45:52 shows the Campaigns list where the same split is visible.

**Where this came from:** Transcript; Key Topics 'Flows, surveys and campaign navigation'; Next Steps

![C13 on screen](screenshots/meeting-00-45-52.png)

![C13 on screen](screenshots/meeting-00-57-00.png)

![C13 on screen](screenshots/meeting-00-59-20.png)

## C14. Flow Survey builder – presentation
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:53:22

**Proposed change:** Don't make the Logic Map the default. Make the survey interface simpler, full-screen and more visual, and make the path sections (Employed, In education, etc.) look more like buttons.

**Context:** Mohammed first suggested the Logic Map as default, then agreed it's 'a bit too much' / heavy for non-technical users. The paths are already listed under Sections. SBD: 'I will make it full screen. I'll make it a lot more visual.'

**Current state:** Logic Map is under Setup Guide. Path sections are in a side panel under Sections.

**What needs changing:** Redesign the flow-survey view: full-screen, visual, card/button-style path selector, no Logic Map default.

**What was on screen:** Flow Survey builder. 00:53:10 list of flows; 00:53:29/00:55:09 Logic map view with question nodes and a properties panel; 00:53:50/00:54:25/00:55:15 Questions view with sections list (Employed/self-employed, In education, etc.) on the left.

**Where this came from:** Transcript; Key Topics 'Flow-survey interface'; Next Steps

![C14 on screen](screenshots/meeting-00-53-10.png)

![C14 on screen](screenshots/meeting-00-53-29.png)

![C14 on screen](screenshots/meeting-00-53-50.png)

![C14 on screen](screenshots/meeting-00-54-25.png)

![C14 on screen](screenshots/meeting-00-55-09.png)

![C14 on screen](screenshots/meeting-00-55-15.png)

## C15. Analytics – tab structure
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:34:04

**Proposed change:** Organise Analytics into four tabs: 1) Overview, 2) Engagement, 3) Subject/Demographic, 4) Individual student. Move the separate Traffic Lights tab into Analytics as the 'Individual student' view.

**Context:** Mohammed: 'those would be the 4 tabs… traffic lights, that would all go under analytics… it should make it clear that these are the individual students.'

**Current state:** Analytics has dashboards/metrics and 6 detailed percentages. Traffic lights is a separate tab.

**What needs changing:** Rebuild the Analytics navigation into the four tabs and move Traffic Lights under Analytics as Individual student.

**What was on screen:** Analytics dashboard (headline rates, cumulative funnel, completions by channel, per-flow summary). 00:39:40 Students page, which Mohammed said would change.

**Where this came from:** Transcript; Key Topics 'Analytics structure and engagement'

![C15 on screen](screenshots/meeting-00-34-04.png)

![C15 on screen](screenshots/meeting-00-34-24.png)

![C15 on screen](screenshots/meeting-00-39-40.png)

## C16. Analytics – Overview tab
- Screenshot status: Screen was up, but the detail was spoken or off-screen
- Discussed at: 01:04:32

**Proposed change:** Overview is a snapshot for senior staff: engagement and response rate, plus the performance of each metric (progression, earnings, use of skills, performance), shown as visual indicators such as bubbles rather than a table. Leave subject highlights out.

**Context:** Mohammed referred to a 'second image' (a table mockup sent on Teams) as the basis for overview, 'but not as a table'. He first mentioned subjects significantly above/below benchmark, then said 'leave subjects out of it'.

**Current state:** Current analytics overview.

**What needs changing:** Build an Overview with engagement/response rate and per-metric performance indicators (bubble-style), with no subject highlights.

**What was on screen:** Analytics dashboard remained on screen. The overview mock-up image Mohammed referred to was in the Teams chat (11 Nov, around 1 AM), not on the shared screen, and is not in ClickUp.

**Where this came from:** Transcript (end of call); Key Topics

![C16 on screen](screenshots/meeting-01-03-30.png)

![C16 on screen](screenshots/meeting-01-04-32.png)

## C17. Analytics – Engagement tab
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:35:45

**Proposed change:** Keep engagement (participation in the survey) separate from performance (survey results). Count anyone who started as a response. Optionally show partial completion / completed key questions separately. Cut down the number of detailed engagement indicators.

**Context:** Mohammed: 'these 6 are too broken down… people don't want to look at 6 percentages.' A 5% engagement rate would make results meaningless.

**Current state:** Six detailed engagement percentages, including 'not started' / 'not clicked' style indicators.

**What needs changing:** Simplify the Engagement tab: response rate = started, optional partial-completion figure, fewer indicators.

**What was on screen:** Analytics dashboard: six headline rate tiles (not sent/failed, delivered, read, clicked, partially completed, fully completed), cumulative funnel and completions by channel.

**Where this came from:** Transcript; Key Topics 'Analytics structure and engagement'

![C17 on screen](screenshots/meeting-00-35-48.png)

![C17 on screen](screenshots/meeting-00-36-40.png)

![C17 on screen](screenshots/meeting-00-37-42.png)

## C18. Analytics – Subject/Demographic tab
- Screenshot status: Screen was up, but the detail was spoken or off-screen
- Discussed at: 00:38:24

**Proposed change:** Add a Subject/Demographic tab that compares subject performance with sector-wide (Cat 2) benchmarks for TEF and league tables, and flags subjects significantly below benchmark. Include demographic splits (ethnicity, IMD, gender, age) only where the provider supplies that data, e.g. via a side filter for subject/age/gender/ethnicity split. One combined tab is fine for now.

**Context:** Mohammed cautioned that results won't be directly comparable because the survey isn't at the 15-month point, so outcomes will generally be poorer. Demographic data depends on the provider. Chat history: 'we will ask for cah subject detail from provider'.

**Current state:** No subject/demographic tab.

**What needs changing:** Build the Subject/Demographic tab with benchmark comparison, below-benchmark flags, a comparability caveat, and optional demographic splits.

**What was on screen:** Analytics dashboard (no subject/demographic tab exists yet); 00:39:40 Students page.

**Where this came from:** Transcript; Key Topics 'Benchmarks and performance terminology'; Chat History

![C18 on screen](screenshots/meeting-00-38-20.png)

![C18 on screen](screenshots/meeting-00-39-40.png)

## C19. Analytics – Subject/Demographic tab columns and totals
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Add a column 'students needed to reach silver'. At the bottom of the table show four percentages: % of population progression red, % use of skills red, % earnings red, and % progression + 1 other indicator red at the same time.

**Context:** Chat History (SBD LONDON relaying Mohammed's request): 'ANALYTICS page can you pls create a tab like this… score would be score from our 9 month survey, benchmark would be last years published benchmark for that score'.

**Current state:** Refers to a table mockup image ('like this') that isn't included in ClickUp.

**What needs changing:** Add the 'students needed to reach silver' column and the four summary percentages under the subject table. Score = 9-month survey result; benchmark = last year's published benchmark.

**What was on screen:** Not shown in the meeting recording. This change comes from Mohammed's Teams chat message ('ANALYTICS page... 11th Nov 1am onwards'); the mock-up table screenshot was sent in Teams and is not in ClickUp.

**Where this came from:** Chat History

No meeting frame is available for this change.

## C20. Analytics – performance terminology
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:41:50

**Proposed change:** For subject-level and overall performance, use TEF language (requires improvement, bronze, silver, gold) instead of red/amber/green.

**Context:** Mohammed: 'red, amber, green can mean different things to different institutions… depending on what the goal is.' TEF ratings are set by the OfS. Student-level can stay RAG.

**Current state:** Red/amber/green used for performance.

**What needs changing:** Switch subject and overall performance ratings to Requires improvement / Bronze / Silver / Gold.

**What was on screen:** Traffic lights page: summary gauges (red/amber/green/not answered counts) and the per-student table with red/amber/green status.

**Where this came from:** Transcript; Key Topics 'Benchmarks and performance terminology'

![C20 on screen](screenshots/meeting-00-42-10.png)

![C20 on screen](screenshots/meeting-00-42-40.png)

## C21. Analytics – individual student RAG percentages
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:41:24

**Proposed change:** Show the individual-level red/amber/green percentages prominently (large).

**Context:** Mohammed: 'I would put the percent… red, amber, green… quite big as well. Um, because the percent is quite important.'

**Current state:** Not stated.

**What needs changing:** Increase the size/prominence of the RAG percentage figures in the individual-student view.

**What was on screen:** Traffic lights page with the red/amber/green/not answered percentage gauges across the top (127, 238, 477, 958).

**Where this came from:** Transcript

![C21 on screen](screenshots/meeting-00-41-40.png)

![C21 on screen](screenshots/meeting-00-40-32.png)

## C22. Traffic light page – table layout (Loom)
- Screenshot status: Screen was up, but the detail was spoken or off-screen
- Discussed at: 00:40:01

**Proposed change:** Make the traffic light the first column, bold, with the whole cell coloured (e.g. red). By default show TEF only, with a filter to switch to league table or show both. Then columns: student ID, graduate name, course, 'timing' (purpose unclear), Reason, Suggested next action, and a separate column for other actions to consider. Keep the Advisor column and the existing per-person click-through, which allows logging communications.

**Context:** Loom 'Designing Traffic Light Views for Student Reviews' (9 Nov 2026), linked in Chat History with 'Review this video and changes here for the traffic - light page.' If filtered to TEF, the reason is the TEF reason only. If both are shown, give separate TEF and league-table reasons. The second light is the league-table RAG, not 'unilight'. Mohammed liked 'the bit at the top'.

**Current state:** Existing traffic-light view shown in the Loom (not available as an image).

**What needs changing:** Reorder and restyle the traffic-light table as described, add the TEF/league-table/both filter, split reasons by system, and add the suggested-next-action and other-actions columns.

**What was on screen:** Traffic lights page (current layout) was on screen while Mohammed said he had made a Loom video about it. The proposed layout itself is in the Loom, whose video could not be downloaded; only its captions are saved.

**Where this came from:** Loom transcript + Chat History

![C22 on screen](screenshots/meeting-00-40-32.png)

![C22 on screen](screenshots/meeting-00-43-20.png)

## C23. Traffic light page – TEF light breakdown (chat follow-up)
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Make clear why the TEF light is red, e.g. skills red and progression red. Show red/green for these 2 or 3 metrics (earnings undecided) as subsections of the TEF light, e.g. a box split into 3 parts, one per metric. Keep the reason text separate from that.

**Context:** Chat History, Mohammed: 'Another thing I'd add to this is to make the link clear…' This is the 'additional context' sent with the Loom, which he asked to be considered too.

**Current state:** Single TEF traffic light.

**What needs changing:** Add per-metric (skills, progression, possibly earnings) red/green subsections inside or beside the TEF light, with the reason text separate.

**What was on screen:** Not discussed on screen during the call; raised in Mohammed's Teams chat message accompanying the Loom. The frame shows the Traffic lights page as it was during the call, for reference only.

**Where this came from:** Chat History; Transcript ('additional context in that same message')

Reference only, not the screen at the time of discussion: ![C23 reference](screenshots/meeting-00-43-20.png)

## C24. Traffic light page – indicator filter and interventions
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Allow filtering by indicator, and only show interventions for the selected indicator. Allow filtering by use of skills, earnings and progression to list students who need specific interventions (e.g. a shift in perception of use of skills).

**Context:** Chat History, Mohammed.

**Current state:** Not stated.

**What needs changing:** Add indicator filters (use of skills / earnings / progression) that also filter the interventions shown.

**What was on screen:** Not discussed on screen during the call; raised in Mohammed's Teams chat message. Reference frame (listed under reference_screenshots, not a matched screenshot): Traffic lights page as shown during the call.

**Where this came from:** Chat History

Reference only, not the screen at the time of discussion: ![C24 reference](screenshots/meeting-00-43-20.png)

## C25. Traffic light page – TEF vs league table systems
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Don't offer both TEF and league-table traffic-light systems in this view, because it confuses things. Provide another simplified view that shows both, so users can see students who perform poorly in both.

**Context:** Chat History, Mohammed. This conflicts with the earlier Loom, which proposed a filter for TEF / league table / both in the same view. The later chat message appears to supersede it.

**Current state:** Not stated.

**What needs changing:** Keep this traffic-light view TEF-only (or one system), and add a separate simplified combined view for students red in both TEF and league tables.

**What was on screen:** Not discussed on screen during the call; raised in Mohammed's Teams chat message. Reference frame (listed under reference_screenshots, not a matched screenshot): Traffic lights page as shown during the call.

**Where this came from:** Chat History

**Notes:** Conflicts with the earlier Loom proposal (see open_questions).

Reference only, not the screen at the time of discussion: ![C25 reference](screenshots/meeting-00-43-20.png)

## C26. Traffic light page – 'looking for work' reasons
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Split 'looking for work' into: 'looking for work and struggling to get interviews' and 'looking for work and struggling to get offers following an interview'.

**Context:** Chat History, Mohammed.

**Current state:** Single 'looking for work' reason.

**What needs changing:** Replace the 'looking for work' reason with the two more specific reasons.

**What was on screen:** Not discussed on screen during the call; raised in Mohammed's Teams chat message. Reference frame (listed under reference_screenshots, not a matched screenshot): Traffic lights page as shown during the call.

**Where this came from:** Chat History

Reference only, not the screen at the time of discussion: ![C26 reference](screenshots/meeting-00-43-20.png)

## C27. Campaign setup – question flow
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Make 'question flow' the main element of campaign setup. Highlight questions that inform TEF in one colour and questions that inform league tables in another. Allow questions to be removed from or added to the flow. Give titles short character limits.

**Context:** Chat History: 'so summary of whats needed: when setting up a campaign, main thing is question flow…'

**Current state:** Not stated.

**What needs changing:** Build a question-flow step with TEF/league-table colour coding, add/remove questions, and short title limits.

**What was on screen:** Not discussed on screen during the call; raised in the Teams chat summary of campaign setup changes. No related screen was shared.

**Where this came from:** Chat History

No meeting frame is available for this change.

## C28. Campaign setup – purpose and targets
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** Ask 'What are you wanting to use this for?' with multi-select TEF / League tables. All questions are still included either way, but the answer lets analysis be tailored. Don't set a completion-rate target. Allow optional targets for progression and use of skills, showing the existing benchmark, noting that this is silver level, and adding a caveat that the score is heavily influenced by subject composition.

**Context:** Chat History summary.

**Current state:** Not stated.

**What needs changing:** Add the purpose multi-select. Remove any completion-rate target. Add optional progression and use-of-skills targets with benchmark, silver-level note and subject-composition caveat.

**What was on screen:** Not discussed on screen during the call; raised in the Teams chat summary. Reference frame (listed under reference_screenshots, not a matched screenshot)s: campaign setup 'Goals' step ('What this campaign is for') shown at 00:55:50 and 01:01:00, which is the closest related screen.

**Where this came from:** Chat History

Reference only, not the screen at the time of discussion: ![C28 reference](screenshots/meeting-00-55-50.png)

Reference only, not the screen at the time of discussion: ![C28 reference](screenshots/meeting-01-01-00.png)

## C29. Campaign setup – client data file guidance
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** List the fields needed from clients in the data file, in the guidance: Student ID; HESA SID/HUSID; Phone number; Taught or registered student?; Domicile; Email; Course Mode (PT/FT); Course Level (detailed, e.g. first-degree, preferred, otherwise UG/PG); Course name; CAH2 subject (if available; the subject tab needs this).

**Context:** Chat History summary: 'Fields we need from clients in data file (need to go in guidance)'.

**Current state:** Not stated.

**What needs changing:** Add these required/optional fields to the data-file upload guidance.

**What was on screen:** Not discussed on screen during the call; raised in the Teams chat summary (client data file fields for guidance). No related screen was shared.

**Where this came from:** Chat History

No meeting frame is available for this change.

## C30. After campaign concluded (truncated)
- Screenshot status: Not shown on screen during the meeting

**Proposed change:** The chat message continues 'Once campaign is concluded:' but the text ends there.

**Context:** The last Chat History entry is cut off in the ClickUp doc.

**What needs changing:** Unknown. The rest of this message needs to be recovered (e.g. from the Teams chat).

**What was on screen:** Not shown. The Teams chat text is cut off after 'Once campaign is concluded:'.

**Where this came from:** Chat History (end)

**Notes:** Source text truncated.

No meeting frame is available for this change.

## C31. Overall – implement captured changes
- Screenshot status: Screen was up, but the detail was spoken or off-screen
- Discussed at: 01:00:30

**Proposed change:** Implement the changes captured by AI during the meeting, plus the changes suggested in the Loom and its accompanying message, so Mohammed can review an amended product.

**Context:** Mohammed will scrutinise the updated product once these changes and 'the changes made by TGC Ewan' are implemented. He'll then get careers managers (Benedict, UEL contact if on board, Reading contact, Kevin Campbell-Corn) to review.

**What needs changing:** Umbrella action covering the items above.

**What was on screen:** Campaign setup 'Goals' step at 01:00:20, then the Analytics dashboard at the end of the call, when Mohammed asked for the AI-captured changes and the Loom changes to be implemented.

**Where this came from:** Next Steps; Key Topics 'Revision and review sequence'

![C31 on screen](screenshots/meeting-01-00-20.png)

![C31 on screen](screenshots/meeting-01-05-56.png)

## Open questions
- The artifact's own rendered content could not be read (Brain returned content: null). The changes come from the parent meeting doc of the same name. If the artifact shows something different (e.g. an AI-built summary or mockups), Euan should export it or paste/screenshot it so it can be checked.
- No screenshots are available. The Teams mockup images (subject/demographic table, overview image) and the Loom visuals aren't in ClickUp.
- Traffic-light TEF/league-table toggle: the Loom (9 Nov) proposes a filter for TEF / league table / both in the same view, but the later chat message says not to offer both systems there and to make a separate simplified combined view. Which one applies?
- The 'timing' column in the Loom table: Mohammed said he didn't know what it was for and wanted to discuss it further.
- Earnings: Mohammed wasn't sure yet whether to include earnings as a TEF-light subsection ('need to look at data further').
- Graduate identity verification: several methods were discussed and none was chosen. Photo ID as a last resort was disputed.
- Flows/Campaigns navigation: no final design was agreed. Mohammed proposed one Outreach tab with a survey vs one-off message choice.
- The last Chat History message ends mid-way at 'Once campaign is concluded:'. The remainder is missing from the doc.
- Mohammed asked for changes suggested in the Loom and 'additional context' to be made, but said the overlap with the meeting changes wasn't specified.
- Mohammed said he has more changes to suggest once a 'functionality to mark changes' is added, and will give detailed page-by-page feedback after the current changes are implemented.
- The hosted survey free-text question: Mohammed said 'I wouldn't have that' / 'I wouldn't have options for that'. It's unclear what he meant, so no change was recorded.
