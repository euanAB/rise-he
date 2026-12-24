# RISE HE proposed changes
Combined record of the 26 proposed changes from the 24 December 2026 review meeting, with the discussion context, what needs changing, and the screen that was showing at the time.
Source: [ClickUp artifact 4be33-19312](https://4569187.clickup.ai/a/h/4be33-19312/a6ca65954f1f554)
ClickUp Brain returned content: null for artifact 4be33-19312, as on 22 Dec. The proposed changes were extracted from the parent meeting notes document page 4be33-36852 (overview, key takeaways, next steps, key topics, transcript) and the attached recording 'Meeting - 12-24-2026.mp4' (1h 37m). They have not been checked against the artifact's rendered content.
Review meeting (24 Dec 2026) between Mohammed Yakub and SBD LONDON on the RISE HE platform: campaign setup (reminder sliders, budget, duration), rewards, graduate analytics overview and subject/demographic analysis, individual traffic lights and table filters, profiles and list creation, and cross-tab and partner-institution filters. SBD undertook to start the discussed edits after the call.
Screenshot summary: 11 changes matched directly to the screen being discussed, 15 with the screen from the discussion but the detail spoken or not yet built, 0 not on screen.
The same record is in proposed-changes.json. Images are in screenshots/.

## C01. Home and check-in templates
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:04:00

**Proposed change:** Offer default check-in templates alongside custom templates that institutions add themselves, possibly with small 'default' / 'custom' labels.

**Context:** Mohammed liked the home options and how a planned check-in appeared there. Check-in configuration is tenant-dependent. Around 04:00 someone says 'We can maybe say, default'. Mohammed estimated a graduate check-in might have around 15 questions, with a shorter version of about 7 or 8.

**Current state:** The Send a survey page offers 'Which survey?' cards: Graduate check-in (48 questions), Short check-in (8 questions), What support do you need? (4 questions), Event feedback (4 questions), plus 'Build a new survey'.

**What needs changing:** Add default templates next to institution-created custom templates, and consider small default/custom labels. Optional.

**What was on screen:** Send a survey page: 'Which survey?' template cards (Graduate check-in, Short check-in, What support do you need?, Event feedback) and 'Build a new survey'. The home page with the planned check-in was shown at about 02:10.

**Where this came from:** Key Topics 'Home and check-in templates'; early transcript ~04:00

**Notes:** The home page itself (02:10) is included as context.

![C01 on screen](screenshots/meeting-00-04-00.png)

![C01 on screen](screenshots/meeting-00-02-30.png)

## C02. Reminder controls – sliders as the default
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:05:09

**Proposed change:** Replace the reminder presets with two default sliders: reminder frequency and maximum number of reminders per individual. Recommended settings should be easy to accept without changes, and the price should change with the settings.

**Context:** Mohammed at 05:09: 'what do you think about the sliders option? ... frequency of reminders and maximum number of reminders for any individual', e.g. 'once every week for a maximum of four times', and users 'could then slide that if they want'. At 10:33: 'the default should be the sliders.' Exact defaults remain open.

**Current state:** 'How often should we remind them?' offers preset cards Light (2 reminders over 12 days), Standard (3 over 14 days), High push (6 over 18 days) and Your own.

**What needs changing:** Make two sliders (frequency, max reminders per individual) the default reminder control, show the recommended settings ('that balance cost versus value'), and update cost as the sliders move.

**What was on screen:** Send a survey, section 3 'How often should we remind them?' with the Light / Standard / High push / Your own preset cards.

**Where this came from:** Transcript 05:09–10:33; Key Topics 'Reminder controls and pricing'

![C02 on screen](screenshots/meeting-00-05-00.png)

![C02 on screen](screenshots/meeting-00-06-20.png)

## C03. Reminder controls – optional day-by-day schedule
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:23:23

**Proposed change:** Keep a less prominent option to set up a tailored day-by-day reminder schedule.

**Context:** Mohammed: some people 'actually want to do day 2 this, day 4 that' – 'day by day scheduling'. But 'most people... don't really care what day things go out', so the button 'shouldn't be prominent... very, very much optional'. At 23:23 he suggests small writing rather than a big button, e.g. 'Set your own day to day' / 'individual day reminder schedule'; wording to be decided later. Message scheduling comes later in the flow.

**Current state:** 'Your own' shows a 'When messages go out' day-by-day list (Day 0 invite, Day 2, 4, 7, 10, 14, 18 reminders) with Edit / channel / time / Remove per row.

**What needs changing:** Keep day-by-day scheduling behind a small, low-prominence link or button; sliders stay the default. Wording and underlying logic can be worked out later.

**What was on screen:** Send a survey with 'Your own' selected and the day-by-day 'When messages go out' schedule.

**Where this came from:** Transcript 09:38–11:53, 23:23–25:05; Key Topics 'Reminder controls and pricing'

![C03 on screen](screenshots/meeting-00-24-30.png)

![C03 on screen](screenshots/meeting-00-23-00.png)

![C03 on screen](screenshots/meeting-00-07-00.png)

## C04. Reminder cost display and tooltip
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:04:20

**Proposed change:** Show the example cost for the selected list/settings (top right) and add a hover tooltip that breaks the cost down.

**Context:** Selecting a list displayed an example cost at the top right; the light option showed 4 to 19p each for 3 reminders over 14 days. At 04:20: 'I would put the cost!' At 20:18: 'I've a tool tip next to it that when you hover over it, it will break it down.'

**Current state:** Example cost shown at the top right of Send a survey (e.g. '£0.04 to £0.19 each'), with a note 'Pauses, quiet times and what happens when someone opens, replies or goes quiet come from your settings. Change reminder settings'.

**What needs changing:** Keep the cost visible and add a hover tooltip breaking down the example cost.

**What was on screen:** Send a survey with the example cost at the top right.

**Where this came from:** Early transcript 04:20; transcript ~20:18; Key Topics 'Reminder controls and pricing'

![C04 on screen](screenshots/meeting-00-05-00.png)

![C04 on screen](screenshots/meeting-00-04-10.png)

## C05. Campaign budget – placement and label
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:12:16

**Proposed change:** Add a 'Budget' field with the reminder settings, labelled 'Budget' rather than 'Maximum budget', with a caveat explaining what happens when it is reached.

**Context:** 11:52: 'definitely have a max budget for the campaign in there'. 12:16: 'I would put that here because this very much relates to the budget.' 13:09: 'don't write maximum budget... But budget'. 15:48: 'having those two sliders, a budget there with a caveat'.

**Current state:** No budget field is visible on the Send a survey page.

**What needs changing:** Add a Budget input next to the reminder sliders, with explanatory caveat text.

**What was on screen:** Send a survey reminder section (presets and day-by-day schedule). No budget field exists yet.

**Where this came from:** Transcript 11:52–15:48; Key Topics 'Campaign budget and lifecycle'

![C05 on screen](screenshots/meeting-00-14-40.png)

![C05 on screen](screenshots/meeting-00-16-40.png)

## C06. Campaign budget – warning and stop behaviour
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:13:58

**Proposed change:** Warn when the selected reminder settings and budget don't align. Once the budget is reached, stop sending reminders, but responses to existing messages and later replies can still incur costs above it.

**Context:** 12:02: 'after that max budget, we no longer send any reminders.' 12:57–13:00: if settings 'will go over that budget, it will prompt them... you risk potentially going over the budget.' 13:58–14:04: 'the moment the budget is reached, we stop sending reminders. But the budget could still be surpassed by those reminded students engaging with us'. 14:30: 'We will stop sending reminders after this budget has been reached.'

**Current state:** No budget warning or stop logic is shown.

**What needs changing:** Validate settings against the budget and show a warning; stop reminders at the budget; make clear that costs can still exceed it slightly.

**What was on screen:** Send a survey reminder section.

**Where this came from:** Transcript 12:02–14:30; Key Topics 'Campaign budget and lifecycle'

![C06 on screen](screenshots/meeting-00-14-40.png)

## C07. Reminder channels
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:15:00

**Proposed change:** Optionally, add campaign channel controls for methods such as email, WhatsApp, SMS and hosted page.

**Context:** Around 15:00: '...but it's for email, WhatsApp, SMS, [hosted] page and whatever.' SBD suggested optional campaign channel controls.

**Current state:** Channels are set per message in the day-by-day schedule (Edit / channel dropdown showing Email, WhatsApp, Text, Usual channel).

**What needs changing:** Consider optional campaign-level channel controls. Suggested, not firmly decided.

**What was on screen:** Send a survey day-by-day schedule with per-row channel dropdowns.

**Where this came from:** Transcript ~15:00; Key Topics 'Reminder controls and pricing'

![C07 on screen](screenshots/meeting-00-16-40.png)

## C08. Campaign duration and conclusion
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:16:09

**Proposed change:** Default campaign duration of six weeks, customisable (shorter or ongoing). For fixed campaigns, conclude the campaign 7 days after the budget is reached so graduates can respond.

**Context:** 16:09: 'fixed period... which is default six weeks, or we can make it eight weeks'. 16:48: 'it will also stop automatically seven days after the budget has been reached'. 19:27–19:36: the seven days 'allow graduates to respond to existing reminders and existing messages. Which will also accrue a cost above the maximum budget but be minimal.'

**Current state:** No duration setting is visible.

**What needs changing:** Add a duration setting (default 6 weeks; custom/ongoing), and end fixed campaigns 7 days after the budget is reached.

**What was on screen:** Send a survey reminder section.

**Where this came from:** Transcript 16:09–19:36; Key Topics 'Campaign budget and lifecycle'

![C08 on screen](screenshots/meeting-00-20-20.png)

## C09. Budget alerts and mid-campaign changes
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:18:12

**Proposed change:** Alert the institution at around 70–80% of budget and offer to increase the budget. Increasing the budget mid-campaign is acceptable; changing frequency mid-campaign is optional if the backend supports it and should not be prominent.

**Context:** 17:58–18:06: when the budget is reached, 'give them an email saying, Do you want to like increase the maximum budget?' 18:12: 'when it gets to normally about 70%... or 80% is a heads up.' 20:57: 'be able to [adjust] the budget midway through.' 21:44: 'an option to increase the maximum budget seems fine.'

**Current state:** No budget alerts.

**What needs changing:** Add a budget threshold alert (70–80%) with an option to increase the budget; allow budget increases mid-campaign.

**What was on screen:** Send a survey reminder section.

**Where this came from:** Transcript 17:58–21:44; Key Topics 'Campaign budget and lifecycle'

![C09 on screen](screenshots/meeting-00-20-20.png)

## C10. Maximum cost estimate
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:22:50

**Proposed change:** Base the maximum cost estimate on the selected slider settings, assuming everyone answers every possible question via WhatsApp or the most expensive method. Automatic recommendations based on budget are an ideal, not a first-launch requirement.

**Context:** 20:38: next to the budget, show in brackets 'the maximum cost of this campaign will be X'. 22:50–23:12: 'the maximum is based on the sliders... everyone answering every possible question there is on WhatsApp or the most expensive way.'

**Current state:** Example cost shown top right; no maximum-cost figure next to a budget.

**What needs changing:** Compute and display the maximum cost from the slider settings using the most expensive channel and full completion.

**What was on screen:** Send a survey with 'Your own' schedule and example cost panel.

**Where this came from:** Transcript 20:28–23:18; Key Topics 'Campaign budget and lifecycle'

![C10 on screen](screenshots/meeting-00-23-00.png)

## C11. Reward options and eligibility
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:39:45

**Proposed change:** Keep rewards institution-specific (organisations add and save their own rewards). Offer no reward, a reward for the first X graduates who respond, or a random prize draw. Drop targeting rewards to graduate subsets.

**Context:** 25:39 onwards and 39:24: 'no reward, random selection voucher, voucher to first X number'. 40:05: 'this will be institutional based'. 41:21: 'scrap the new reward thing' – institutions set the reward settings. 43:43–43:50: 'A subset of graduates... Actually scrap the subset of graduates.' Subset targeting dropped for complexity and equity.

**Current state:** 'Offer a reward?' shows No reward, £5 coffee voucher, £50 shopping voucher draw, plus '+ New reward'.

**What needs changing:** Rework reward choices to: No reward / reward to first X graduates who finish / random prize draw; institutions define their own rewards; no subset targeting.

**What was on screen:** Send a survey, section 4 'Offer a reward?' with New reward dialog.

**Where this came from:** Transcript 25:39–28:18, 39:24–44:25; Key Topics 'Reward configuration and eligibility'

![C11 on screen](screenshots/meeting-00-39-50.png)

![C11 on screen](screenshots/meeting-00-40-10.png)

![C11 on screen](screenshots/meeting-00-40-30.png)

## C12. Reward configuration – value, count and total cost
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:47:03

**Proposed change:** Use sliders for voucher value and recipient/winner count, with the total cost updating as the sliders move (e.g. 10 vouchers at £100 = £1,000).

**Context:** 26:12: 'You could even put a slider here saying no reward or... what value'. 28:35: 'two sliders saying the value of the voucher and how many winners'. 47:03–48:04: 'two sliders. The value of the voucher... if it's 10 vouchers for 100 pound each... a thousand... put in a little box saying the cost for that reward.'

**Current state:** New reward dialog has fields 'For everyone who finishes / Prize draw', 'What it is', 'Worth, in pounds', 'Meet you will give (optional)', 'How they get it', 'Rules students can read'.

**What needs changing:** Add value and count sliders and a live total-cost box.

**What was on screen:** Send a survey 'Offer a reward?' with the New reward dialog open (For everyone who finishes / Prize draw, What it is, Worth in pounds).

**Where this came from:** Transcript 26:12–28:35, 47:03–48:10; Key Topics 'Reward configuration and eligibility'

![C12 on screen](screenshots/meeting-00-48-20.png)

## C13. Reward fulfilment and voucher choices
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:45:57

**Proposed change:** Let the institution choose who fulfils rewards: the provider issues vouchers and bills the Rise HE account, or the institution fulfils them offline. For offline fulfilment the provider supplies the entitled graduates; for a prize draw it also selects the winners. A campaign rewards area was suggested. SBD offered to try to provide voucher choices (Amazon, One for All, other high-street vouchers).

**Context:** 44:50: 'We would give the vouchers out or we would bill them.' 45:12: 'NSS picks the people then we give the vouchers out.' 45:57: 'we'll have a toggle that says who facilitates the reward.' 46:18–46:21: 'list of graduates who are entitled to it. With the prize draw, we pick the graduates as well.'

**Current state:** No fulfilment choice is visible.

**What needs changing:** Add a fulfilment toggle and a rewards area; define available voucher types.

**What was on screen:** Send a survey rewards section with the New reward dialog.

**Where this came from:** Transcript 44:46–46:39; Key Topics 'Reward fulfillment and messaging'; Next Steps

![C13 on screen](screenshots/meeting-00-48-20.png)

![C13 on screen](screenshots/meeting-00-52-00.png)

## C14. Reward messaging
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:51:39

**Proposed change:** Generate a default reward message from the reward settings, with editable wording and variables for voucher value and quantity. Placement, required variables and whether numbers can be edited remain open.

**Context:** 48:15–49:06: the first message will mention the reward; a {reward} variable. 50:16: 'we have a default there.' 51:39–51:55: show the first message in the reward view, 'automatically edit that first message as they do the settings', then they edit the wording. 52:08: 'I won't let them edit the numbers' (undecided). 52:46: '90% of these decisions are going to keep us default.'

**Current state:** Reward message not shown in the reward setup.

**What needs changing:** Add a default, settings-driven reward message (preview/edit) in the reward view; SBD to draft the reward flow for review.

**What was on screen:** Send a survey rewards section with the New reward dialog.

**Where this came from:** Transcript 48:15–52:50; Key Topics 'Reward fulfillment and messaging'

![C14 on screen](screenshots/meeting-00-52-00.png)

![C14 on screen](screenshots/meeting-00-52-05.png)

## C15. Individual students view – focus and terminology
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:53:30

**Proposed change:** The Individual students view should mainly show the table for identifying graduates who need support; don't force existing cards into other tabs. Use 'graduates' rather than generic 'profiles'.

**Context:** 53:13–54:20: 'Find students who need support should take them to the individual students... that would literally just be this bit here. All this stuff will go in different other tabs.' 'individual students tab leave as this table and then all of the cards... needs to go into student overview.' 56:42–56:51: 'profiles... There'll be graduates... so we can just pick graduates.'

**Current state:** Analytics Students view contains summary bars and cards above the Students table; grouping options include 'Red with no adviser', 'Most urgent' etc.

**What needs changing:** Keep the individual table as the focus of Individual students; move summary cards to Overview; rename 'profiles' to 'graduates' where relevant.

**What was on screen:** Analytics Students: summary bars and cards with the Students / individual table below; View menu open.

**Where this came from:** Transcript 53:09–56:51; Key Topics 'Graduate support view and overview ratings'

![C15 on screen](screenshots/meeting-00-53-40.png)

![C15 on screen](screenshots/meeting-00-54-20.png)

![C15 on screen](screenshots/meeting-00-54-30.png)

## C16. Overview – indicator and overall ratings
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 00:55:51

**Proposed change:** Show prominent gold, silver, bronze or requires-improvement labels for each of the three overview indicators, plus an overall performance label.

**Context:** 55:51–56:19: 'for each of these, there should be a quite prominent... coloring and text saying gold, silver, bronze or requires improvement' for the three cards, and 'another card or something that says overall [TEF]... based on these overall stuff.'

**Current state:** Analytics Overview shows Response rate 58.6%, Progression 71.3%, Use of skills 64.4%, Earnings 80.7% dials without rating labels.

**What needs changing:** Add rating labels/colours to the three indicator cards and an overall performance card.

**What was on screen:** Analytics Overview with the four dials (Response rate, Progression, Use of skills, Earnings).

**Where this came from:** Transcript 55:47–57:47; Key Topics 'Graduate support view and overview ratings'

![C16 on screen](screenshots/meeting-00-55-40.png)

![C16 on screen](screenshots/meeting-00-56-20.png)

![C16 on screen](screenshots/meeting-00-56-40.png)

## C17. Overview – TEF caveat
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 00:58:06

**Proposed change:** Clearly caveat the overall overview label as not a TEF prediction: it reflects the three overall indicators and doesn't account for subject or subgroup breakdowns.

**Context:** 58:06: 'you should have a caveat saying this is not an estimate of your [TEF] rating... based on the overall performance of each of these three'. 58:45: 'not designed to be predicting what they're going to get for [TEF]'. 63:19: 'that should be heavily caveated.' Mohammed will provide exact wording.

**Current state:** No overall label or caveat yet.

**What needs changing:** Add the caveat beside the overall label; wording pending from Mohammed.

**What was on screen:** Analytics Overview dials.

**Where this came from:** Transcript 58:06–63:19; Key Topics; Next Steps

![C17 on screen](screenshots/meeting-00-59-20.png)

## C18. Overview – subjects and demographics of concern
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:03:31

**Proposed change:** The overview should flag subjects and demographics of concern across two metrics for potential OfS investigation, showing progression, use of skills and earnings. Add population.

**Context:** 62:12: 'we should put population of total here as a third column'. 63:31: 'in the overview it should have any splits, any demographics or subjects that are of serious...' 64:49–64:56: 'List of subjects are below benchmark for two of the metrics... flagged by OFS and a list of demographics likewise'. Mohammed's computing example (9% below benchmark for progression, 6% for use of skills) illustrated a possible concern.

**Current state:** Subject and demographic page shows 'Score against benchmark' bars and side lists 'Students with a red indicator', 'Progression red', 'Use of skills by gender'.

**What needs changing:** Add overview sections listing subjects and demographics below benchmark on two metrics, with all three indicators and population.

**What was on screen:** Analytics Subject and demographic: score-against-benchmark chart by subject with side panels.

**Where this came from:** Transcript 60:39–65:00; Key Topics 'Subject and demographic analysis'

![C18 on screen](screenshots/meeting-01-00-40.png)

![C18 on screen](screenshots/meeting-01-01-20.png)

## C19. Subject and demographic analysis – columns and parameter
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:07:40

**Proposed change:** Show all three indicators as columns side by side, with a colour-coded overall TEF rating. A parameter should switch the breakdown between subject and demographics (ethnicity, age, IMD, gender); this is distinct from filtering. Demographic data is optional for institutions. Separate redundant visualisations need not all be kept.

**Context:** 66:52: 'I want to have them as separate columns and have the percentages as values.' 67:43: 'any time you have a [TEF] rating, I want it to be colored.' 68:09–68:42: instead of subject, show ethnicity/age/IMD/gender via a parameter; 'That's different from a filter'. 71:08: 'very important to have all three showing at the same time'.

**Current state:** Subject and demographic page shows one indicator chart at a time with benchmark bars.

**What needs changing:** Build a table with progression, use of skills and earnings columns plus coloured overall rating, and a subject/demographic parameter.

**What was on screen:** Analytics Subject and demographic with subject bars and tooltip; parameter dropdowns at top.

**Where this came from:** Transcript 66:25–71:08; Key Topics 'Subject and demographic analysis'

![C19 on screen](screenshots/meeting-01-07-40.png)

![C19 on screen](screenshots/meeting-01-08-40.png)

![C19 on screen](screenshots/meeting-01-08-50.png)

![C19 on screen](screenshots/meeting-01-11-40.png)

## C20. Individual traffic-light logic
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:13:19

**Proposed change:** Individual traffic lights use progression and use of skills only, not earnings: two red = red, one red and one green = amber, two green = green. Leave out an organisational override. Earnings stays in the aggregate TEF views.

**Context:** 70:09: 'for students, there's no amber. It's only red [or] green.' 73:19–73:26: 'If both are red... it will be red. Once red one green [amber]... both green... green.' 73:44: 'we can give them the option to override it' – later left out.

**Current state:** Students table shows TEF light, Progression, Use of skills, Earnings columns.

**What needs changing:** Compute the individual traffic light from progression and use of skills only.

**What was on screen:** Analytics Students individual table with TEF light, Progression, Use of skills, Earnings.

**Where this came from:** Transcript 70:09–73:44; Key Topics 'Individual traffic lights and table controls'

![C20 on screen](screenshots/meeting-01-13-00.png)

![C20 on screen](screenshots/meeting-01-12-10.png)

## C21. Individual table – indicator selection and columns
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:15:18

**Proposed change:** Simplify indicator selection so users can view progression, use of skills or both, showing the relevant intervention/reason columns for each. Other columns generally fixed; optional per-user drag-and-drop ordering acceptable if easy.

**Context:** 75:18: 'don't give them the option of all the columns... Just have progression...' 75:46–76:14: 'can you drag and drop... they should be able to pick up one column and then drag it to rearrange' for that user. 77:14: 'I don't like this column thing here.'

**Current state:** Students table has a Columns control and Group menu.

**What needs changing:** Replace the column picker with a simple progression / use of skills / both selector; optionally allow drag reordering.

**What was on screen:** Analytics Students table with Columns menu.

**Where this came from:** Transcript 75:09–77:14; Key Topics 'Individual traffic lights and table controls'

![C21 on screen](screenshots/meeting-01-15-20.png)

![C21 on screen](screenshots/meeting-01-16-40.png)

![C21 on screen](screenshots/meeting-01-17-20.png)

## C22. Individual table – filters
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:19:47

**Proposed change:** Add filters for overall red, amber, green or all; mode and level; and selection of a cohort or custom list rather than all uploaded profiles together.

**Context:** 79:05–79:19: 'some more level... Part time level postgraduate undergraduate.' 79:47–79:57: 'have a filter showing you just want to see red... amber as well?' 80:32: 'see by cohort or by the custom list that they've created.'

**Current state:** Students table filter row: search, All, 2C, Tours.

**What needs changing:** Add RAG, mode, level and cohort/custom-list filters.

**What was on screen:** Analytics Individual students table with the TEF light, Progression, Use of skills and Next action columns. Just before, at 01:19:30, an Excel 'Individual Interventions Sheet' from the TEF data guide was open.

**Where this came from:** Transcript 79:05–80:32; Key Topics 'Individual traffic lights and table controls'

![C22 on screen](screenshots/meeting-01-20-40.png)

## C23. Profiles – lists – new list conditions
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:22:20

**Proposed change:** Extend the conditions available in Profiles > Lists > New list (plain-English input configuring AND/OR conditions): use-of-skills, progression and on-track ratings, missing records, prior nonresponse, lack of profile/tool engagement, no advisor.

**Context:** 81:46: 'Configure that based on other conditions that you've said in that plain English message.' 82:20–83:11: 'Use of skills', 'Progression rating', 'easy to identify people that we don't have any information for', 'never engaged with their student hub profile', 'never opened or access certain tools', 'people that don't have an advisor'.

**Current state:** New list page: 'Who do you want on this list?' plain-English box, 'Match all of the' condition rows, AND/OR, 'Add a condition'.

**What needs changing:** Add the suggested conditions to the list builder.

**What was on screen:** Profiles > Lists > New list with plain-English input and condition rows.

**Where this came from:** Transcript 81:46–83:22; Key Topics 'Profiles and list creation'

![C23 on screen](screenshots/meeting-01-21-30.png)

![C23 on screen](screenshots/meeting-01-22-30.png)

## C24. Cross-tab filters and partner data
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 01:24:35

**Proposed change:** Add mode, level and taught/registered filters across tabs where possible (taught, registered or both), plus a detailed partner breakdown.

**Context:** 84:35–85:03: 'there should be mode level in every tab if you can... and also taught or registered.' 85:15–85:48: institutions want to see how they do with partner colleges and institutions and which partners are bringing them down. 91:15–91:34: 'mode level taught slash registered... taught is done by BNU and registered is done by [partners]'.

**Current state:** Analytics tabs have filters such as subject, All, 2C but no mode/level/taught-registered filters.

**What needs changing:** Add mode, level and taught/registered filters across tabs, and partner breakdowns.

**What was on screen:** Analytics Subjects view with subject bars and the Students table filters.

**Where this came from:** Transcript 84:35–85:48, 90:13–91:56; Key Topics 'Cross-tab filters and partner data'

![C24 on screen](screenshots/meeting-01-23-30.png)

![C24 on screen](screenshots/meeting-01-24-40.png)

## C25. Teaching institution / partner representation
- Screenshot status: Screen from the discussion shown, but the detail itself was spoken or not yet built
- Discussed at: 01:26:31

**Proposed change:** Represent the teaching institution and partners, e.g. a teaching-institution field in the profile and profile upload; mirror the TEF taught/registered split while allowing detailed partner views. The data model and terminology remain open.

**Context:** 85:51–86:07: 'maybe if we add like teaching institution... and then we can list the partners as well... part of the profile upload'. 86:40–87:22: one university may review data for ~20 partner institutions; 'partner institution or something'; SBD: 'I would say teaching institution.' 90:19–90:28: BNU's BNU/partner split and college/partner split. Both agreed the person teaching a student should be visible in the profile.

**Current state:** Subjects view shows subjects; no teaching institution field.

**What needs changing:** Design a simple cross-institution approach; SBD to try to develop it.

**What was on screen:** Analytics Subjects view (subject bars), discussed as a place where institution could be shown instead of subject.

**Where this came from:** Transcript 85:51–94:41; Key Topics 'Cross-tab filters and partner data'

![C25 on screen](screenshots/meeting-01-26-35.png)

![C25 on screen](screenshots/meeting-01-28-30.png)

## C26. Profile – campus / teaching location and finish date
- Screenshot status: Screen shown at the time of discussion
- Discussed at: 01:35:40

**Proposed change:** Add campus or teaching location to the profile overview. Showing a full finish date (rather than month and year) was raised but not resolved.

**Context:** SBD: 'instead of finished, it should be a full date rather than a month and a year, right?' Mohammed: 'It should be campus as well.' SBD: 'So we need a camp, a teaching location. Yeah. So in personal details, add in—' (about 95:51).

**Current state:** Profile personal details show Name, Student ID, Lives in, Date of birth, Advisor; course section shows Finished 'Jul 2026'.

**What needs changing:** Add campus/teaching location to personal details; decide on full finish date.

**What was on screen:** Graduate profile (Daniel Price) with personal details, course and surveys.

**Where this came from:** Doc transcript near end; Key Topics 'Profiles and list creation'

![C26 on screen](screenshots/meeting-01-35-40.png)

![C26 on screen](screenshots/meeting-01-36-00.png)

## Open questions
- Exact defaults for the reminder frequency and maximum-reminder sliders.
- Wording of the optional day-by-day schedule option.
- Reward message placement, required variables, and whether numerical details can be edited.
- Exact wording of the overview TEF caveat (Mohammed to provide).
- How teaching institutions and partners are represented across differently structured institutional data, and the terminology.
- Whether the profile should show a full finish date rather than month and year.
