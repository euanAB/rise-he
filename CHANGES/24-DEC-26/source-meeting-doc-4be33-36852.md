**Attendees:** SBD LONDON, SBD LONDON, Mohammed Yakub
**Duration:** 1h 37m
[https://t4569187.p.clickup-attachments.com/t4569187/281f975c-d6b2-44d8-832e-13dba4bacdba/281f975c-d6b2-44d8-832e-13dba4bacdba.mp4?view=open&filename=Meeting%20-%2012-24-2026.mp4](https://t4569187.p.clickup-attachments.com/t4569187/281f975c-d6b2-44d8-832e-13dba4bacdba/281f975c-d6b2-44d8-832e-13dba4bacdba.mp4?view=open&filename=Meeting%20-%2012-24-2026.mp4)
### Overview

The meeting reviewed campaign setup, rewards, graduate analytics, profiles and list creation. The participants agreed on several design changes, while reward messaging and the representation of partner institutions remain to be worked out.

### Key Takeaways

*   **Simplify reminder setup**: The agreed design uses default sliders for reminder frequency and maximum reminders per individual, with a less prominent option for a day-by-day schedule. Recommended settings and changing costs should be visible; exact defaults and schedule wording remain open.
*   **Budget stops reminders, not all costs**: Reminders will stop when the campaign budget is reached, although responses to existing messages may add costs. Fixed campaigns will conclude seven days after the budget is reached; a six-week default was proposed, with customizable durations including ongoing campaigns.
*   **Rewards retain two eligibility mechanisms**: Institution-specific rewards will remain available, with no reward, a reward for the first X graduates to respond, or a random prize draw. Subset targeting was dropped; fulfillment can be billed to the Rise HE account or handled offline by the institution.
*   **Overview ratings need a TEF caveat**: The proposed overview would show indicator ratings and an overall performance label, clearly caveated as not a TEF prediction because it does not account for subject and subgroup breakdowns. Aggregate analysis should show progression, use of skills and earnings together and allow demographic or subject splits.
*   **Individual and aggregate reporting differ**: Individual traffic-light logic will use progression and use of skills, excluding earnings and organizational override. Earnings remain in the separately discussed aggregate TEF views; the individual view should focus on the support table and relevant filters.
*   **Partner data representation remains open**: The participants favored a taught/registered split for now, alongside a detailed partner split, but institutions may record partner data differently. A simple cross-institution approach and its terminology still need work.

### Next Steps

- [ ] **SBD LONDON**: Work on the discussed product edits, starting now, including reminder sliders, budget presentation and optional day-level scheduling, plus analytics, individual-student, list-condition, profile-location and requested cross-tab filter changes. Keep backend-dependent options qualified and work out detailed reminder logic later.
- [ ] **SBD LONDON**: Try to provide voucher choices, as offered, following the discussion of Amazon, One for All and other high-street vouchers.
- [ ] **SBD LONDON**: Plan a reward-flow draft covering the two reward mechanisms, voucher value and count, cost, fulfillment and message treatment.
- [ ] **Unassigned**: Review the reward-flow draft after SBD LONDON has prepared it.
- [ ] **Mohammed Yakub**: Provide exact wording for the overview caveat that the overall label is not a TEF prediction and excludes subject and subgroup breakdowns when developing the platform's finer details.
- [ ] **SBD LONDON**: Try to develop a simple approach to representing teaching institutions and partners across differently structured institutional data, considering taught/registered and detailed partner views.
### Key Topics
*   **Home and check-in templates** Update
    *   Mohammed liked the home options and the way a planned check-in appeared there.
    *   Check-in configuration is tenant-dependent. The group discussed offering default templates alongside institution-added custom templates, potentially with small default/custom labels.
    *   Mohammed estimated a graduate check-in might have around 15 questions, with a shorter version of about 7 or 8.
*   **Reminder controls and pricing** Decision
    *   The agreed direction is two default sliders: reminder frequency and maximum reminders per individual. Recommended settings should be easy to accept without changes, while price changes with the settings; the exact defaults remain open.
    *   A less prominent option should allow a tailored day-by-day reminder schedule. Its wording and underlying logic can be worked out later; message scheduling comes later in the flow.
    *   Selecting a list displayed an example cost at the top right: the light option showed 4 to 19p each for 3 reminders over 14 days. The group agreed a hover tooltip could break down the example cost.
    *   SBD LONDON suggested optional campaign channel controls for methods such as email, WhatsApp, SMS and hosted page.
*   **Campaign budget and lifecycle** Decision
    *   The budget should sit with reminder settings, with a warning when the selected settings and budget do not align. Once the budget is reached, reminders stop, but responses to existing messages and subsequent replies can still incur costs above it.
    *   For fixed campaigns, Mohammed proposed concluding the campaign 7 days after the budget is reached to allow graduates to respond. A 6-week default duration was suggested, with shorter or ongoing campaigns also possible.
    *   The group discussed an alert around 70% or 80% of budget, with 80% the later example, and an option to increase the budget. Increasing the budget mid-campaign was acceptable; changing frequency mid-campaign was optional if easy to support in the backend and should not be prominent.
    *   The maximum cost estimate should use the selected slider settings and assume everyone answers every possible question via WhatsApp or the most expensive method. Automatic recommendations based on budget were described as an ideal, not a first-launch requirement.
*   **Reward configuration and eligibility** Decision
    *   Rewards remain institution-specific: organizations can add and save their own rewards. The proposed choices are no reward, a reward for the first X graduates who respond, or a random prize draw.
    *   The group dropped targeting rewards to particular graduate subsets or favorable responses, citing complexity and equity concerns.
    *   The proposed configuration uses sliders for voucher value and recipient or winner count, with the total cost updating as the sliders move. For example, 10 vouchers at £100 each would total £1,000.
    *   SBD LONDON suggested Amazon, One for All and other high-street vouchers and offered to try to provide voucher choices; the exact scope of that offer was not specified.
*   **Reward fulfillment and messaging** Update
    *   The proposed fulfillment choice is for the provider to issue vouchers and bill the Rise HE account, or for the institution to fulfill them offline. For offline fulfillment, the provider would supply the entitled graduates; for a prize draw, the provider would also select the winners.
    *   A campaign rewards area was suggested for managing rewards and limits for a particular send. Mohammed cited NSS as an existing example where NSS selects recipients and the provider issues vouchers.
    *   The group discussed a default reward message generated from settings, with editable wording and variables for details such as voucher value and quantity. Placement, required variables and whether numerical details can be edited remain open.
    *   SBD LONDON will draft the reward flow for later review.
*   **Graduate support view and overview ratings** Decision
    *   The individual students view should primarily show the table for identifying graduates who need support; existing cards should not be forced into other tabs. For the current audience, the group chose the more specific term “graduates” rather than generic “profiles.”
    *   Mohammed requested prominent gold, silver, bronze or requires-improvement labels for each of the three overview indicators and an overall performance label.
    *   The overall overview label must be clearly caveated as not a TEF prediction: it reflects the three overall indicators and does not account for subject or subgroup breakdowns. Mohammed will provide exact wording during finer-detail development.
    *   Mohammed explained that TEF assessment also considers subject and demographic performance and submission context. The computing example—9% below benchmark for progression and 6% below for use of skills—illustrated a possible concern, not a reported outcome; population size and the submission could affect the assessment. Mohammed requested population in the discussed breakdown.
*   **Subject and demographic analysis** Update
    *   The proposed overview should flag subjects and demographics of concern across two metrics for potential OFS investigation, showing progression, use of skills and earnings.
    *   The detailed analysis should show all three indicators simultaneously as columns, alongside a color-coded overall TEF rating. A parameter should switch the breakdown between subject and demographics such as ethnicity, age, IMD or gender; this is distinct from filtering the data.
    *   Demographic information would be optional when institutions do not have it, though Mohammed noted that better data supports better reporting. Separate redundant visualizations need not all be retained.
*   **Individual traffic lights and table controls** Decision
    *   For individual traffic-light logic, use progression and use of skills, not earnings: two red indicators give red, one red and one green give amber, and two green indicators give green. The group chose to leave an organizational override out. Earnings remains in the separate aggregate views.
    *   Simplify indicator selection so users can view progression, use of skills or both, with the relevant intervention or reason columns shown for each selection. Other columns should generally remain fixed; optional user-specific drag-and-drop ordering was acceptable if easy.
    *   Requested filters include overall red, amber, green or all; mode and level; and selection of a cohort or custom list, rather than showing all uploaded profiles together. Mode examples were full-time and part-time, and level examples were postgraduate and undergraduate.
*   **Profiles and list creation** Update
    *   The walkthrough showed an individual profile's Notes and Activity side panel containing activity for that person. SBD LONDON said surveys appear on the right-hand side of the profile.
    *   The profile overview should include campus or teaching location. A full finish date was raised as a question but not resolved.
    *   In Profiles > Lists > New List, SBD LONDON described plain-English input intended to configure AND/OR conditions. Suggested additional conditions included use-of-skills, progression and on-track ratings, missing records, prior nonresponse, lack of profile or tool engagement, and having no advisor.
*   **Cross-tab filters and partner data** Update
    *   Mohammed requested mode, level and taught/registered filters across tabs where possible, including taught, registered or both, plus a detailed partner breakdown.
    *   The data model remains open because institutions may record partners differently. Mohammed described BNU's existing BNU/partner Boolean and separate college/partner field; SBD LONDON suggested a simpler teaching-institution field in the profile and upload.
    *   For now, Mohammed favored mirroring the TEF taught/registered split while also allowing detailed partner views and examining how data arrives from different institutions. Both agreed the person teaching a student should be visible in the profile.
    *   SBD LONDON will try to develop an approach to partner representation; the requested filters are part of the broader product edits.
*   **Product edit work** Update
    *   SBD LONDON undertook the discussed edits and said work would start after the call. SBD described a planned transcription and screen-review workflow to identify tasks and make changes; these changes were not demonstrated as complete in the meeting.
    *   SBD said the previous day's changes took about 30 minutes. Mohammed suggested a tentative catch-up tomorrow or Friday after the changes, without setting a deadline.

*   Transcript
    **Mohammed Yakub:** Sound like him. You're on mute. I don't know what— no, that's TGC. Um, can you hear me? I
    **SBD LONDON:** Hold on. No.
    **Mohammed Yakub:** can
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** hear you.
    **SBD LONDON:** Sorry, my bad. I'm on a YouTube device. Cool.
    **Mohammed Yakub:** Yeah,
    **SBD LONDON:** Do you want to share your screen with me?
    **Mohammed Yakub:** yeah, you're going. I'll do that.
    **SBD LONDON:** Go for it. Sorry, I'm going to log off. That's my bad.
    **Mohammed Yakub:** Um, okay, so I know that I'm going— okay, let's start with home.
    **SBD LONDON:** Oops.
    **Mohammed Yakub:** Um, I guess, um, yeah, I like these 3 options. I guess you had to explain the metric button, but that could be really what this bit is for, so I guess you don't really need— and when you plan a check-in, it goes on. Okay, that's perfect. So it goes on straight to here. Um, new follow-up, first contact with these students. Okay, perfect. I like this, really like this. Um, okay. Um, so yeah, so would these be set that we would, um, We would, um, set these. By the way, it won't be 48 questions for the graduate check-in. It would be
    **SBD LONDON:** Whatever,
    **Mohammed Yakub:** like,
    **SBD LONDON:** David. So,
    **Mohammed Yakub:** yeah, yeah, it would be like 15 maybe. And then
    **SBD LONDON:** yeah.
    **Mohammed Yakub:** we could, we could do a shortened version for people who want that, um, which has like 7
    **SBD LONDON:** So this is
    **Mohammed Yakub:** or
    **SBD LONDON:** whatever
    **Mohammed Yakub:** 8 questions.
    **SBD LONDON:** the unit configures. So this is a tenant dependent.
    **Mohammed Yakub:** Okay, so that makes sense. But like, um, but we'd have default for each one of these, right?
    **SBD LONDON:** Yeah, we can do it. Yeah, that's fine.
    **Mohammed Yakub:** Yeah, but, um,
    **SBD LONDON:** We
    **Mohammed Yakub:** well,
    **SBD LONDON:** can
    **Mohammed Yakub:** I
    **SBD LONDON:** have
    **Mohammed Yakub:** get—
    **SBD LONDON:** an option
    **Mohammed Yakub:** hmm,
    **SBD LONDON:** that says, or choose from one of our templates and customize our templates.
    **Mohammed Yakub:** yeah, or yeah, no, I guess it would be like our templates plus any additional custom ones that they've added would appear here.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** Um, I don't think we should differentiate between them, but we can maybe say Um, default, default, default, default, custom, custom, custom, like at
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** the top in like little writing. Um, how often should we remind them? Um, I would do a, um, I would put the cost here somewhere.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** The rough cost.
    **SBD LONDON:** It's— so if you was— okay, if you press a list, choose a list, it'll show at the top right.
    **Mohammed Yakub:** Okay, so choose a list.
    **SBD LONDON:** There you go.
    **Mohammed Yakub:** There you go. Okay, so if you put light, that's 4 to 19p each. So 3 reminders over 14 days. Okay, um, what do you think about the sliders option, uh, whereas like frequent—
    **SBD LONDON:** I like that.
    **Mohammed Yakub:** yeah, so frequency of reminders and
    **SBD LONDON:** Okay.
    **Mohammed Yakub:** maximum number of reminders for any individual.
    **SBD LONDON:** So on how often should we remind them, have a slider
    **Mohammed Yakub:** So
    **SBD LONDON:** that
    **Mohammed Yakub:** yes, it would
    **SBD LONDON:** lets
    **Mohammed Yakub:** be—
    **SBD LONDON:** them see the
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** price
    **Mohammed Yakub:** it'd
    **SBD LONDON:** change.
    **Mohammed Yakub:** be— yes, it would be 2 questions. Um, so there wouldn't be a big thing saying how, but how often should we remind them Um, every week, every 2 weeks, every 3 weeks, um, or every 2-3 days, whatever. Um, maximum number of reminders as well.
    **SBD LONDON:** Yeah. Okay. What happens when you press your own?
    **Mohammed Yakub:** Um, okay, yeah, because I don't think they ultimately— they don't want to— they don't want to feel like they're doing all the admin of this.
    **SBD LONDON:** Yes. There must be some kind of autonomy there.
    **Mohammed Yakub:** Yeah. Um, so they want to leave it to us. So what I think, what I think we do is have 2 sliders, have the default being, you know, reminding maybe once every 4 days for a maximum of 4 times. Um, or, or let's say once every week for a maximum of 4 times or whatever. And they could then slide that if they want, or we would make it very easy and very clear to them to say, if you're happy with these settings, just move on. 'Cause that's what they want to see. They kind of want to just see, okay, these are the recommended settings that balance cost versus value. Let's move on. Or they could choose to move it. Um, we want to make it as quick for— as hassle-free for them to do this as possible. So I think giving these 4 options, it limits them a lot. Um, whereas if you have default and then the sliders could give them the flexibility of if they want to really change it, they can.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** Yeah, yeah. So it would be, um, frequency of reminders, maximum number of reminders, and then they'd have a, um, what is it called, they can also put a maximum budget in, in there. Um, and if the maximum budget seems unfeasible with the, um, with their options Or like we can maybe, yeah, if the maximum budget seems unfeasible for the options, then we can flag it saying, um, this, it seems like, um, we, you know, it should be less free, like we should, um, you know, alter some of the options to make it cheaper. This is, and then default automatically make it go to our recommended thing based on the maximum budget. But I guess that would improve over time. I think, yeah, that would just be like the ideal, but that doesn't need to be in the, in the first launch of the product. But yeah, I think definitely at least have the maximum budget for the campaign. And if there was anything that was like, okay, the maximum budget is like £100, but the minimum cost will be £100, then we'd flag them and say, look, you're gonna have to like basically, um, adjust the sliders, um, towards the left sort of thing. Um, but yeah, if you were to make that amendment, then we can kind of see how it looks then and Obviously the logic behind it we could figure out after. Um, yeah,
    **SBD LONDON:** So slider for the main part, your own. Do you want to change the way it looks a little bit, make it easier, make it more, give it more variables?
    **Mohammed Yakub:** so, so the sliders will replace everything because
    **SBD LONDON:** Okay,
    **Mohammed Yakub:** you've
    **SBD LONDON:** but
    **Mohammed Yakub:** got—
    **SBD LONDON:** how about ones that do want to customize and go in themselves?
    **Mohammed Yakub:** oh, okay, so like they actually want to do day 2 this, day 4 that.
    **SBD LONDON:** Yeah, because some people, some people, they're feeling like that in it. They do want to have some control
    **Mohammed Yakub:** Um, okay. So then I would reword your own. I would say, um,
    **SBD LONDON:** or customize.
    **Mohammed Yakub:** okay, um,
    **SBD LONDON:** So slider or customize, right?
    **Mohammed Yakub:** yes, um, slider or, um, date, day-by-day scheduling. Um, so, and I could be like, I do want to do it by frequency and max. No, so the default should be the sliders. But then there should be a little button saying, would you like to set up your own schedule for the campaign? And then that's what would take them to this, because most people
    **SBD LONDON:** Scheduling
    **Mohammed Yakub:** don't want—
    **SBD LONDON:** comes later.
    **Mohammed Yakub:** no, so it'd be— yeah, but what I mean is, whatever you'd call this, would you like to, um, what was it called? Would you like to create your own, um, What is it called? Whatever you call this, um, your own reminder.
    **SBD LONDON:** And, uh, frequencies,
    **Mohammed Yakub:** Um, what is it called?
    **SBD LONDON:** contact frequencies.
    **Mohammed Yakub:** Yeah, but I would say most people wouldn't want to go to that level of detail. They might do that with scheduling with specific messages, but not like— and they don't really care what day things go out. They just want a rough, you know, idea of outreach frequency and engagement really. Um, so that shouldn't really be prominent because most people wouldn't really bother with that. Like, that button shouldn't be prominent. It shouldn't be in your face. It should just sort of be like for people who really want it, very, very much optional.
    **SBD LONDON:** Yeah, I think
    **Mohammed Yakub:** Um, and yeah, definitely have a max budget for the campaign in there as well so we know Um, not to— so after that max budget, we no longer send any reminders. But,
    **SBD LONDON:** billing comes in later.
    **Mohammed Yakub:** huh,
    **SBD LONDON:** I think billing comes in later.
    **Mohammed Yakub:** are there a budget?
    **SBD LONDON:** I believe so.
    **Mohammed Yakub:** But I would put that here because this, this very much relates to the budget.
    **SBD LONDON:** Um, quite important, right?
    **Mohammed Yakub:** Yeah, and this very much relates to the budget. So, uh,
    **SBD LONDON:** So normally
    **Mohammed Yakub:** yeah.
    **SBD LONDON:** for campaigns on like Facebook and LinkedIn or whatever, it'll say, or Google Ads even, it'll say set a minimum budget and send a maximum budget. We'll just do a maximum budget for the meantime. Yeah.
    **Mohammed Yakub:** Well, I wouldn't say maximum budget because it does— the maximum budget mean we're not allowed to go over that.
    **SBD LONDON:** Maximum budget, yeah, means you can't go over. But then if they've set frequency or they've selected something that will go over that budget, it will prompt them and it'll say, Just to let you know, you risk potentially going over the budget, but bearing in mind they can be charged the minimum or the maximum.
    **Mohammed Yakub:** So I would say, um, don't put— don't write maximum budget, put budget, right? And then what we do Um, what we do is we have a thing that says, um, what's it called? So the rule is, um, we go by their frequency there, but if, if it's unusual, we'd flag it beforehand and they would change it to align. And we'd have, um, like basically make, make sure that they kind of align. But then the rule is we go by their frequencies for every— for all the students, the whole scheduling thing. But the moment the budget is reached, we stop sending reminders. And but the budget could still be surpassed by those reminded students engaging with us and us therefore responding back to them with the next stage.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** Does that make sense? Because that's out of our control.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** So then we say, um, what's your maximum budget? We will stop sending reminders after this budget has been reached.
    **SBD LONDON:** I would do as well is allow them to customize the methods for frequency because some of them might be like, it's not worth using resources for phone calls and push them to the careers portal for the outbound phone calls for this campaign. So I should have a toggle for, okay, this campaign allow for frequency and reminders for email, WhatsApp, SMS, hosted page, and whatever.
    **Mohammed Yakub:** Okay, yeah, that makes sense. Um, but, uh, yeah, sorry, just, um, following on from a thought that I had. Um, so they would, um, sorry, I completely forgot. So it's basically they had a budget and Basically, we wouldn't send them any outreach. But, um, but yeah, I can't remember what I was going to say after that, but it'll come back to me anyway. Um, okay, so I think just having those 2 sliders, a budget there with a caveat saying we won't send any reminders after this. Oh yeah, that's what it was. The campaign will end will automatically end, um, either at the, um, what's it called, uh, the fixed period of fixed period that we've set, which is default 6 weeks, or we can make it 8 weeks. But I would, I don't know, maybe 6 weeks is good. Um,
    **SBD LONDON:** So for a
    **Mohammed Yakub:** or
    **SBD LONDON:** campaign, sometimes it can be ongoing as well. So you can have a start date, which is normally fixed, but you can have an ongoing,
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** or you can have a fixed
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** end date. Yeah.
    **Mohammed Yakub:** no, so yeah, so obviously that's customizable. So our default would be 6 weeks. They can
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** do ongoing or they could do a shorter one. But the campaign will also, for the fixed campaigns, they will also stop automatically 7 days after the budget has been reached, regardless of when that is.
    **SBD LONDON:** Press that again.
    **Mohammed Yakub:** So the campaign will conclude 7 days after the budget has been reached. Regardless of when that is.
    **SBD LONDON:** Right, okay.
    **Mohammed Yakub:** Yeah, because if they've got a short budget, um, and they
    **SBD LONDON:** But
    **Mohammed Yakub:** wanna,
    **SBD LONDON:** then what if they're like, oh, they want to throw another £200 at it and they want to start it up again?
    **Mohammed Yakub:** then we would ultimately advise for them to put the maximum budget in from the very start because we'd say, look, it's, it may not reach its probably not gonna, um, well, it may not reach a maximum budget, but at least that gives us more legroom to play with and maximize engagement.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** Um, but what we can do is we can give— when the maximum budget is reached, we can give them an email saying, um, do you want to top up? Do you want to like, um, increase the maximum budget,
    **SBD LONDON:** So when it gets to normally about 70%, it would say, or 80%, it's a heads up, you're starting to reach the campaign budget.
    **Mohammed Yakub:** or—
    **SBD LONDON:** The
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** thing is, that budget should be maximum £748 or whatever the maximum campaign is.
    **Mohammed Yakub:** yeah, but obviously our pricing would be a lot higher than this. Um,
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** yeah, but, um, oh yeah, so, but ultimately Um, yeah, so whatever the maximum is, they can't go above that maximum budget anyway. Um, but, um, yeah, so once it gets to like 70% or let's say 80%, then they'll say they'll have the option to either increase their maximum budget or the campaign will conclude 7 days after the maximum budget has been reached to also allow— and reminders will conclude, will stop being sent once the maximum budget has been reached. But that 7-day period is basically to allow graduates to respond to existing reminders and existing messages, which will also accrue Accrue cost above the maximum budget, but be minimal. Yeah.
    **SBD LONDON:** more flexibility with the campaign pricing and the maximum price to give them more visibility of transparency for pricing for per campaign, right? Or per send, I should say.
    **Mohammed Yakub:** Yeah. Yeah. So be percent.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** But yeah. So does that make sense? So like,
    **SBD LONDON:** Yeah, I'm just, I'm sorry, I'm just speaking because I know that it's transcribing.
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** I think
    **Mohammed Yakub:** go on.
    **SBD LONDON:** where the example cost is at the top, have a tooltip
    **Mohammed Yakub:** Mm-hmm.
    **SBD LONDON:** next to it that when you hover over it, it will break it down.
    **Mohammed Yakub:** Mm-hmm. Okay. Yeah. Yeah, definitely. And maybe for the maximum budget, we— so the bit where it says maximum budget, we put it again in brackets, maximum budget bracket. The maximum cost of this campaign will be X. And
    **SBD LONDON:** Okay,
    **Mohammed Yakub:** then no.
    **SBD LONDON:** now what if they decide, oh, hang on a minute, we found money out somewhere. They want to change the frequency of mid-campaign. They need to be able to do that, right? And be able to update the budget midway through.
    **Mohammed Yakub:** That,
    **SBD LONDON:** It's income. We're not going to say no to income.
    **Mohammed Yakub:** but
    **SBD LONDON:** If they want to spend, they can spend.
    **Mohammed Yakub:** no, but it should really, that should really be for future campaigns. That yes, they can, but most people would just say, okay, this extra income, let's pour it into the next campaign. But if you want to get, if you want to have that option, sure, there's no reason why not. Like the more flexibility,
    **SBD LONDON:** Just because
    **Mohammed Yakub:** the better.
    **SBD LONDON:** I—
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** yeah, I know that. We do it all the time
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** where it's like, oh, hang on a minute, this sale has done better than we thought it would be. Do you know what? Throw an extra 80 quid at it. Throw another 150 at it.
    **Mohammed Yakub:** Um,
    **SBD LONDON:** Do you know what I mean? So
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** giving them the option to spend money isn't a bad thing.
    **Mohammed Yakub:** yeah. So giving them an option to increase the maximum budget seems fine, but in terms of altering the frequency and things like that, if that can be done easily in the backend, um, in terms of doing that, that's fine. I, I'm— I have no problem with that as long as it doesn't overwhelm Like, it shouldn't be like in-your-face sort of thing. Um, it should just be like an option that people are aware of. Um, yeah, I don't think it needs to be a prominent piece of information that they know that they could alter the campaign rules and stuff halfway through. Um, but it's useful piece of information to know. Um, I guess. And also, it's the more flexibility the better, right? So yeah, if it's— it's very much optional, but if there's a way to do that, then sure, definitely. Yeah, and the maximum here should be the maximum if both sliders are pushed to the limit. Um, and also everyone— well, actually, no, sorry, the, the maximum is based on the sliders. But yeah, it should be based on like everyone answering every possible question there is, um, on WhatsApp or the most expensive way. Okay, so I think we've got a good idea of this. Um, yeah, so your own definitely should not be a big button here. It should be like a small thing here in small writing saying, um,
    **SBD LONDON:** Demise
    **Mohammed Yakub:** we do that,
    **SBD LONDON:** mind frequency.
    **Mohammed Yakub:** or, um,
    **SBD LONDON:** So so far means
    **Mohammed Yakub:** not, not quite frequency because then they can think, oh, isn't this customizing reminder frequency? But it would be like, um, set your own day-to-day, um, Or is it something that I guess we can think of the exact wording later, but, um, it's maybe like a, um, day, um, individual day, um, reminder schedule, something like that. Um, I,
    **SBD LONDON:** right.
    **Mohammed Yakub:** I, yeah, I know you're saying that, um, scheduling comes later, so that might confuse things, but Um, reminder schedule is different from maybe, um, because ultimately you have the reminder schedule, but then later on they could set what goes in that. Then maybe we'll have like, um, later on whatever they customize here. If they said 3, 6, 9, 12, then that will have what you want to send, uh, day 3, 6, 9, 12. Does that make sense? Um, so it could be like, yeah,
    **SBD LONDON:** Is
    **Mohammed Yakub:** yeah, so it could be like, okay, um, customized, um, create a, um, more tailored day level, um, individual day reminder schedules or something, something like that. But obviously like the wording we can think of later. Um, okay, that's Go on to engagement now.
    **SBD LONDON:** there the page ending that you're on?
    **Mohammed Yakub:** Huh?
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** Sorry, where was it? Home? No. Where was I? Overview? No. Where was I? Oh yeah, I clicked on plan checking campaign. Offer award optional. I would also put a bigger voucher draw, like no reward or custom. Yeah, you've got custom here. Um, £5 coffee voucher, £50 shopping voucher draw. Um, you could even put a slider here saying no reward, or they can have a slider saying what value the voucher would be, and then that would come out of their budget and we'd send the voucher.
    **SBD LONDON:** So end of a brand new web. And the review potential, even if it's later on. But basically they can say, oh, we want to get 5 £50 vouchers, we'll get commission off them vouchers if we use a platform or portal.
    **Mohammed Yakub:** Yeah, could do. So I guess once we're a little bit bigger.
    **SBD LONDON:** Oh yeah,
    **Mohammed Yakub:** Yeah. Yeah. Can I call you? Can I just mute for a couple minutes? Just give me 1 second.
    **SBD LONDON:** cool.
    **Mohammed Yakub:** Oh yeah, it's fine. I was just calling back my dad because he was calling me, um, but, um, yeah, he didn't answer. Yeah, no, that's fine. Um, he might call me back, so I might take it. But, um, yeah, but yeah, I guess like we can do like a, um, like we can have an option, no reward, voucher to first, um X number voucher to every— no, actually not everyone to finish— voucher to first X number who finish, um, about, uh, prize draw voucher. And then if they click voucher to first X number finish, then they can have like, what's the value of the voucher? 5, a slider from 0 to 50. To first X number, they can have that slider there as well, how many people would get that. And then they would come up with the total cost of that next to it. Or if they select this, then they'll just have one slider saying— oh yeah, no, I would have 2 sliders saying, um, the value of the voucher or, um, and how many winners randomly selected there'll be. Something like that. Yeah, are you there? I'm sorry, I can't see.
    **SBD LONDON:** Hi, sorry, I'm back. You still with me? Hello? I think you've muted or you stepped away.
    **Mohammed Yakub:** I'm back.
    **SBD LONDON:** Was you okay?
    **Mohammed Yakub:** Yeah, yeah, I'm just, um, dealing with my son. Um, Yeah, no, so I was,
    **SBD LONDON:** Did you say oi to him over there?
    **Mohammed Yakub:** huh,
    **SBD LONDON:** Do you say oi to him?
    **Mohammed Yakub:** dealing, dealing with my son. I said,
    **SBD LONDON:** Hmm? No, no, but no, no, but do you do you say oi to him?
    **Mohammed Yakub:** oi, no, I
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** used to, but he doesn't like— he, he doesn't see that as like— he doesn't know that that's something like, um, so I go,
    **SBD LONDON:** Bye.
    **Mohammed Yakub:** I just go, I'm really like Partially, and then he, he could tell by the tone that that's bad. And then sometimes he listens, sometimes he doesn't.
    **SBD LONDON:** How do you deal with them not listening?
    **Mohammed Yakub:** Um, thing is, you can't really discipline him at this stage. Like, you just take him away from whatever danger, and then if he's not listening, then you just take him, take him away. Like, he's not— he doesn't really have that understanding of right and wrong in it. But sometimes,
    **SBD LONDON:** Not yet.
    **Mohammed Yakub:** yeah, yeah, but sometimes he actually does listen at this stage. 11 months old.
    **SBD LONDON:** There's a TV show that I think you should watch with your wife. I don't think if you watch TV together or not, that's something you do or not.
    **Mohammed Yakub:** We do watch like programs and stuff, but not live TV.
    **SBD LONDON:** Watch, um, The Secret Life of 5-Year-Olds. It'll be very, very insightful
    **Mohammed Yakub:** Hmm,
    **SBD LONDON:** to you.
    **Mohammed Yakub:** Secret Life of Five Roads. Let me text that to my wife so I don't forget.
    **SBD LONDON:** It's quite funny. You know what, I think even us as a family, we used to watch it and it's so eye-opening. Obviously your son, maybe not, he might not go into like a public setting, but still it's the same principles.
    **Mohammed Yakub:** Yeah. Okay, yeah, I just sent her, um, that. Okay, that's really interesting. Um, TGC, you and you can ignore this conversation. That's not— um, um, okay. Yes, I think what— where we left off was this reward bit. I really like it. Um, obviously we should have like flexibility. Rather than have like a new reward for every different amount, what we do is we have like no reward. And first of all, um, like we have the choice between random selection, um, so no reward, random selection voucher, voucher to first X number, um,
    **SBD LONDON:** No, press— I'm not sure how this works. Press new reward because this will be institutional-based because some institutions will be like, yeah, we do this, this, this, and others will be like, no, we can't afford to do that. So this will be based on what they offer as long as we can facilitate on the system. Um, but what I would also add here is variables for the people that do get given the reward. For example, they can choose the variables, i.e., let's say that only the people that come back green will qualify for the reward, or only people that come back as, you know, select the variables of people that can be entitled to the award.
    **Mohammed Yakub:** Hmm, okay, it seems a bit discriminatory, but like,
    **SBD LONDON:** I mean, it is, but it's up to them if they choose that option or not. Just because we facilitate it doesn't mean that they have to do it.
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** What's your take on that?
    **Mohammed Yakub:** but I think it would look bad on us if it's something we facilitate.
    **SBD LONDON:** I think, yeah, fair enough.
    **Mohammed Yakub:** It's like, okay, so they responded more favorably, so we're just going to give them a little bribe, innit?
    **SBD LONDON:** Well, I think that's the reality of how it works anyway.
    **Mohammed Yakub:** Oh yeah, but nobody's gonna admit that, you know.
    **SBD LONDON:** Yeah, fair enough.
    **Mohammed Yakub:** Um, so, um, but I think scrap the new reward thing. We have
    **SBD LONDON:** Yeah. How do
    **Mohammed Yakub:** no—
    **SBD LONDON:** they add daily rewards?
    **Mohammed Yakub:** but you know, they could set the settings of the reward.
    **SBD LONDON:** Oh, okay. Let's say that they've come up with a new one and they need to set it
    **Mohammed Yakub:** Um,
    **SBD LONDON:** up quickly. Where
    **Mohammed Yakub:** okay,
    **SBD LONDON:** do they sell that reward?
    **Mohammed Yakub:** okay, yeah, fair enough, they could do that, but This, these options, what I would do, I would have no reward, um, reward to, um, first X, um, first X graduates who finish, and reward a random, um, prize draw.
    **SBD LONDON:** Okay, so first they need to choose a reward and then they need to choose the, uh, what do you call it, the qualification. Sorry, the people that qualify for the reward.
    **Mohammed Yakub:** Yeah, so like it shouldn't either way, it shouldn't look like this. So it could, it could even be, um, what's okay, um,
    **SBD LONDON:** Do you know when the organization logs in for the first time, they won't see this. They'll have to add a new reward. They won't see this. That'll
    **Mohammed Yakub:** okay,
    **SBD LONDON:** be depending on— it gets saved. This isn't— this will vary per institution. It depends on the reward that they set for them,
    **Mohammed Yakub:** okay,
    **SBD LONDON:** not
    **Mohammed Yakub:** that
    **SBD LONDON:** what we
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** say.
    **Mohammed Yakub:** okay,
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** that makes sense. Okay,
    **SBD LONDON:** yeah,
    **Mohammed Yakub:** so
    **SBD LONDON:** makes
    **Mohammed Yakub:** new
    **SBD LONDON:** sense.
    **Mohammed Yakub:** reward. So what, what we would do is in the new reward we'd have the sliders here. Um, or you'd have— it wouldn't be for everyone who finishes because that's not going to be in the budget. Um, it's going to be for, for first X number of people or prize
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** draw.
    **SBD LONDON:** so we need more numbers and then we need a toggle that can randomize, a toggle that lets them choose the reward,
    **Mohammed Yakub:** Yeah, but, um,
    **SBD LONDON:** choose if they get the reward and go on.
    **Mohammed Yakub:** yeah, so okay, so 3 then. Um, First X number who finish prize draw subset of students. Okay, a subset of graduates. Okay, that's 3. Um, I mean, actually, I've scrapped the subset of graduates. It's going to be way too many variables there. Is it to do with their subject? Is it to do with this? Is it to do with that? That's going to be way too complicated. And also, um, I don't think It is equitable, and universities are all about equitable equity.
    **SBD LONDON:** Yeah. Yeah. Okay. So if we just facilitate What is the maximum number of vouchers that you have?
    **Mohammed Yakub:** Yeah, and so I don't think we should even do that. I think we should just do first X number who finish, and then our first X number who respond, our prize draw. Those are the two options. Then
    **SBD LONDON:** So, you know, a lot of organisations, they'll say at the end of the survey, we'll reach out within 60 days. And basically they trust people forget by that time, and then they don't end up giving the vouchers out. It's very common.
    **Mohammed Yakub:** We would say we would give the vouchers out and we would try to bill them.
    **SBD LONDON:** Yeah. So
    **Mohammed Yakub:** So,
    **SBD LONDON:** that
    **Mohammed Yakub:** you know
    **SBD LONDON:** means
    **Mohammed Yakub:** what,
    **SBD LONDON:** that they need to select the vouchers that we,
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** that
    **Mohammed Yakub:** so, you know,
    **SBD LONDON:** we predetermined.
    **Mohammed Yakub:** you know, um, NSS.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** So for the vouchers that we send for that, um, NSS, funnily enough, the NSS picks the people, then we give the vouchers out.
    **SBD LONDON:** Oh, wow. Okay.
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** So we need to define what vouchers they can get. So we should give them an option of Amazon, One for All, Um, a couple of other high street ones.
    **Mohammed Yakub:** Yeah, yeah,
    **SBD LONDON:** I can,
    **Mohammed Yakub:** or
    **SBD LONDON:** I'll try and provide
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** it for them.
    **Mohammed Yakub:** and then we can have the option of them giving the voucher out if they want to. So, um, they can either—
    **SBD LONDON:** Yeah, so that, uh-huh.
    **Mohammed Yakub:** yeah, so they can either, um, just do it through us, which will be easier for them, and we'll just bill
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** them for it, or we can give them the option for them to send it out.
    **SBD LONDON:** so we'll have a toggle that says who facilitates the reward, bill it to the Rise HE account, or facilitate it offline.
    **Mohammed Yakub:** And then that way we don't get involved in the voucher at all. All we do
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** Is
    **SBD LONDON:** if there's— if they facilitate offline.
    **Mohammed Yakub:** yeah. All we do is tell them the list of graduates who are entitled to it. With the prize
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** draw, we pick this the graduates as well.
    **SBD LONDON:** yeah. Okay,
    **Mohammed Yakub:** Yeah, but
    **SBD LONDON:** so at the end of the survey or the end of the send, in like the analytics tab at the side of it, we'd have another tab called
    **Mohammed Yakub:** prize
    **SBD LONDON:** campaign
    **Mohammed Yakub:** draw.
    **SBD LONDON:** rewards or
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** whatever it is. And then they can manage overview and set and change their limits all in there for that certain send.
    **Mohammed Yakub:** Yeah, that makes sense.
    **SBD LONDON:** Okay.
    **Mohammed Yakub:** Um, so yeah, so how this should look, I would say, is, um, first X number who respond, um, or prize draw. Um, then what you have is 2 sliders. One, the value of the voucher. 2, how many? So if they selected first X number, um, so the first how many? Is it first 10, first 50, first 100? Okay, if it's prize draw, how many, um, how many winners will there be? Right, so that will be the second one. Yeah,
    **SBD LONDON:** I'll build on
    **Mohammed Yakub:** um,
    **SBD LONDON:** that.
    **Mohammed Yakub:** yeah, and then, um, In the— on the side or somewhere, there'll be like a total spend. Um, so if it's 10 vouchers for £100 each, there'll be somewhere that says £1,000 total, total cost. Um,
    **SBD LONDON:** Okay.
    **Mohammed Yakub:** yeah, and that, that will go up as the sliders move. Um,
    **SBD LONDON:** At the end of offer a reward then. Let's just put in a little box saying the cost for that reward.
    **Mohammed Yakub:** yeah, and also
    **SBD LONDON:** And then,
    **Mohammed Yakub:** that that reward will be sent, um, to— so basically in our template we would have, say, in our flow, the first message will be, um, mentioning the reward.
    **SBD LONDON:** yeah, it'll prompt them to add it into their message.
    **Mohammed Yakub:** Yeah, um, yeah, pretty much. Um, and but it would be like a case of there'll be some sort of placeholder there that it it prompts them in order to finish the campaign, they have to edit the message to add the reward in there. Um, are
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** we— are—
    **SBD LONDON:** So,
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** you know, like when you go to type in the message and then, you know, it says, hi, Alex. You type in hi bracket open first dot name close bracket, right? It'll be bracket open reward close bracket and then it'll
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** be
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** the reward message.
    **Mohammed Yakub:** yeah. Um, okay. Um, yeah, and then it could be like, or based on their Based on their settings, we could do that automatically.
    **SBD LONDON:** Yeah, they might want to word it a bit differently. So we need to, we need to say here when it says offer a reward, we need to say underneath, how do
    **Mohammed Yakub:** Okay.
    **SBD LONDON:** you want this to look? How do you want this? How do you want to preview this in your campaign? Or how do you want this to be sent to
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** profiles? And then they type the message and then they press the variable of the value,
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** the amount, and the option. As long as they put in the ones that are required, which is Whatever they— I don't know, whatever's
    **Mohammed Yakub:** So
    **SBD LONDON:** viable. For example, they may need to type in now where they can spend it, when it— I don't know, when it expires,
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** you know,
    **Mohammed Yakub:** but
    **SBD LONDON:** just a variable.
    **Mohammed Yakub:** yeah, but like I would say we have a default there. So we have it. So based on their settings, we have wordiness preset. So if it says, um, 5 winners, um, get £100 each for Amazon, then our message will say, um, for a chance to win a £100 Amazon voucher Um, all right, maybe we might mention that there's 5 vouchers. We might not. The NSS does, um, but we don't need to, right?
    **SBD LONDON:** Business
    **Mohammed Yakub:** For a chat—
    **SBD LONDON:** messages. Yeah.
    **Mohammed Yakub:** yeah, well, uh, for a chance to win one of 5 £100 Amazon vouchers. Um, so, so basically, B, for a chance to win one of, um, quantity And then, um, price amount, type of voucher. So you know how you said first name, so that will be the sort of thing that we, that we do.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** And then,
    **SBD LONDON:** So in offer a reward, they'd build how it looks here and then in the actual message builder they'll just type in reward.
    **Mohammed Yakub:** yeah, but
    **SBD LONDON:** Does
    **Mohammed Yakub:** I
    **SBD LONDON:** that
    **Mohammed Yakub:** would,
    **SBD LONDON:** make sense?
    **Mohammed Yakub:** I would say here we have that first message there, right here in this view here. It would say, um, hi And then it automatically edit that first message as they do the settings, and then they edit the wording here of how they want it to look. That way they know the reward, um, they're just editing the wording, and they can't edit the number. It won't let them edit the numbers. It would just— but it might— that, like, in terms of they have— well, I, I don't know, like, it could let them edit it however they want, right? But, um, what I'm saying is that,
    **SBD LONDON:** Let me work on it. Let me
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** plan the draft and then
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** we'll review after. I've got enough to work with.
    **Mohammed Yakub:** yeah, yeah, the, the only reason why I was saying to put the message here is because it's already fresh in their mind what the reward is, and they can just very easily, um, work around our default, um, and change it if they want. Or most people would just keep it the same. Remember, 90% of these decisions, they're going to keep us default. So we can just— the more we can default for them,
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** the
    **SBD LONDON:** Yes.
    **Mohammed Yakub:** better.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** Yeah, okay, that's fine. Now I think we've done enough on that, so let's go on to view results of— okay, yeah, that's great. And find students who need support. Find students who need support should take them to Yeah, individual students, which will be, um, that, you know, the— where was the traffic, the traffic light? Oh, here, the bottom bit. So find, find students who need support. Um, that would literally just be this bit here. All this stuff will go, um, in the, in different other tabs. Yeah.
    **SBD LONDON:** Do you want one?
    **Mohammed Yakub:** Huh. So, um, well, yeah, okay. So the, this is the only thing that would be in the individual students tab because the whole point of individual students tab is for people to see which individual students
    **SBD LONDON:** Maybe students.
    **Mohammed Yakub:** need support.
    **SBD LONDON:** Okay,
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** so individual students tab, leave as this table, and then all of the cards above showing the data in analytics/students, that needs to go into student overview.
    **Mohammed Yakub:** Um, I would say some of this isn't needed. Some of this needs to go in other places. So I think let's not force ourselves to use all of this stuff in terms of that. Let's design the other stuff, how they should look rather than trying to add these into different other things.
    **SBD LONDON:** Yeah, yeah,
    **Mohammed Yakub:** Yeah,
    **SBD LONDON:** cool.
    **Mohammed Yakub:** so like main reasons, that's not so intuitive about what that's trying to say. Um, like, I— so that, yeah, that could go in overview in terms of, um,
    **SBD LONDON:** What was in overview at the minute?
    **Mohammed Yakub:** overview. Yeah, overview needs to change quite a bit. Oops, wait. Um,
    **SBD LONDON:** If you,
    **Mohammed Yakub:** Oh no, no, sorry.
    **SBD LONDON:** if you change the survey above.
    **Mohammed Yakub:** Yeah. Oh yeah, yeah. So I wasn't expecting to see just that because I knew there was a lot more there. Yeah, so overview, the overview
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** is great. I think, um, response rate is good. I would say for each of these there should be a, um, quite a prominent something here, um, that are even some sort of coloring and text. Saying gold, silver, bronze, or requires improvement
    **SBD LONDON:** All 4 of the cards,
    **Mohammed Yakub:** for, for these
    **SBD LONDON:** please.
    **Mohammed Yakub:** 3 cards. And then you have, you have another card or something
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** that says, um, overall TEF, and it has gold, silver, bronze, or requires improvement based on these overall stuff, right? Um, And then, yeah, what needs attention? Um, okay,
    **SBD LONDON:** Yep.
    **Mohammed Yakub:** against
    **SBD LONDON:** Change
    **Mohammed Yakub:** it,
    **SBD LONDON:** students to profiles because there might be graduates, there might be prospects,
    **Mohammed Yakub:** it'll
    **SBD LONDON:** there might be anybody.
    **Mohammed Yakub:** be graduates, all graduates for now. So we can just put graduates, um, because that
    **SBD LONDON:** Sorry,
    **Mohammed Yakub:** will make it, that will make it seem more specific, and the more specific
    **SBD LONDON:** next
    **Mohammed Yakub:** the better. Yeah. Um, Otherwise it just seems very generic. And, um, okay, against your benchmarks, um, okay, so you've already got that kind of that red, uh, you know, gold, silver, bronze stuff here that I was saying, but I think you should really go there. Um, and then
    **SBD LONDON:** governance
    **Mohammed Yakub:** maybe,
    **SBD LONDON:** is a new card.
    **Mohammed Yakub:** um, sorry, so I'm saying like the Um, no, I'm talking about for each one it should be gold, silver, bronze that requires improvement, right? Um, but then either as a new card there should be an overall— but the thing is there's not really an overall percentage. Um, but, um, just based purely on the overall, uh, performance of these, um You can just put an overall TEF being gold, silver, bronze, or requires improvement. But then you should have a caveat saying this is not an estimate of your TEF rating. This is just based on the overall performance of each of these 3, and it doesn't take into account the subject breakdowns, the the subgroups that may be assessed,
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** which are shown on other tabs. Yeah, so that's a very important caveat because if you have
    **SBD LONDON:** Okay.
    **Mohammed Yakub:** an overall TEF rating here, they might think, oh, is that what we're going to get for TEF? Okay, right. And they might start using that. So there's a very big caveat that this is not designed to be predicting what they're going to get for TEF. This is,
    **SBD LONDON:** Oh, you know, I thought that was the idea of the platform.
    **Mohammed Yakub:** um, no, no. So the, the overview tab, um, the overview tab is not meant to, um, I'm saying particularly the, the overview tab because you can't really just purely because I was going to say the, oh, because you've got The way TEF is configured, you've got, you know, the overall population for progression, use of skills, and earnings, and you're going to be rated at performance against that. Okay, but you're
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** also
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** going to be rated against performance for individual subjects and Um, by the way, these subjects, you should have the option to change them into demographics and things like that.
    **SBD LONDON:** So where it says
    **Mohammed Yakub:** Um,
    **SBD LONDON:** score against benchmark. Wait, try to do it there. Try to do it in the tabs at the top and it should do it.
    **Mohammed Yakub:** um, no, no, I'm talking about we shouldn't filter for these. There should be an option to split for them. Does that make sense? Just like how there's an option to split for subject here. Um,
    **SBD LONDON:** Scroll down,
    **Mohammed Yakub:** so
    **SBD LONDON:** what's below?
    **Mohammed Yakub:** Yeah, so with TEF, they're not only rating what the overall score is, because technically if 2 scores are more than 5% below benchmark, then overall will be requires improvement technically. But even if this looks fine, Um, and even if it looks how it— like, basically one is 2% below, this is 4% below, and that's above. So then technically that would be like a bronze, right? Um, for subject, they're going to look at any subject that classifies under requires improvement and investigate them. And if there's no, um, if there's no sufficient reason as to why there requires improvement, then ultimately that's going to contribute toward— like, that's basically going to be evaluated whether or not that would constitute, um, requires improvement overall, even if the overall figures are fine. Does that make sense?
    **SBD LONDON:** 对。Yes.
    **Mohammed Yakub:** So for example, computing, um, If computing was low for— okay, so this is a perfect example. Computing, 9% below benchmark for, um, progression and, um, 6% below for use of skills. If that's a significant population— so that's another thing, we should put population of, um, total here as a 3rd column. That's a significant— even if that's not a huge population, but it's a sizable population, that alone could give the institution a requires improvement rating even if the overall figures are fine. It could or could not depending on the institution's TEF submission because the TEF submission is meant to give context around performance in these areas as well as like things that, um, basically showing impact of improvements and this and that, blah blah blah. So you can see why it's not really possible to just put one rate, like one rating there that's meant to be a prediction of TEF. You can't do that on the overall tab. What you do is based on these overall percentages, you could give a overall-ish performance,
    **SBD LONDON:** 嗯。
    **Mohammed Yakub:** right? But that, this should, that should be heavily caveated, um, and I, I'll
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** give you the exact wording of that when we're, um, developing the finer details of the platform, right? Um, but yeah, like, I, I like, um, this. I would say in the overview In the overview, it should have any, um, splits, any, um, so demographics or subjects that are of serious concern. Yeah, in here. And it should be as an overall testing, a serious concern overall, not for a specific metric. So like, because ultimately this is a bit different where there has to be 2 that are poor for that subject to be poor. So if, um, so to be honest, you don't need to worry about the logic of it. That's, that's my job. But ultimately what you'd have is against the benchmarks, you'd have a list of subjects And a list of subjects and demographics, um, or even you have a section for subjects, a section for demographics here. A list of subjects that are below benchmark for, um, for 2 of the metrics, so that, that means that they will be flagged by OFS, and a list of demographics Likewise, right? And, um, so does that make sense? Um, and then, so the way, the way it could be shown is like this: subjects, performance for— so 3 columns here. So this is subjects, 3 columns here: progression, use of skills, earnings. Um, and then it would show, um, the percentages. And basically this would be a list of those that are flagged as being of concern and potential for being investigated by OFS. Yeah, so then, um, so that's essentially what, what that would show. And then the same for demographics. So the demographics would be a mixture of different specific ethnicities, age, IMD, any demographic they give us. And we're gonna be requesting quite a lot of demographics. If they don't have that information, it's optional at the end of the day, but the better the data, the better the reporting. So that's— I want to skip over engagement for a second. Let's go to subjects and demographic. Um, so now this one, if you look here, for each of them, what I want to do is I want to not have them as separate tabs. I want to have them as separate columns and have the percentages as values. So that 9.4 would be a value under progression, then another one under use of skills and earnings. Because yes, graphs are nice, but the sort of people who are going to be looking at this, if we can tell them what the graph means, that's more important than showing them the graph. So If we say, um, progression, earnings, use of skills, and the resulting TEF rating for that subject. Yeah, whether that be requires improvement, gold, silver, or bronze. And anytime you have a TEF rating, I want it to be colored. Requires improvement will be red, bronze, silver, or gold will be bronze, silver, or gold. Right? Yeah. And there should be a— so these are filters, but there should be a parameter that allows you to, instead of seeing subject here, you'd see ethnicity or age or IMD or gender. Does that make sense? So if the— so the parameter, if right now it's selected as subject, if you change that to gender, what you're going to see here is male, female, and the performance for both. That's different from a filter that filters all these subjects to just female students. Because you're still looking at subjects, isn't it? Does that, does that make sense? Yeah. Um, and then, um, I think scrap this. You can maybe put that in, um, individual students, maybe have that little thing, maybe at I don't know, it's not really necessary. That might be good in the individual students tab, maybe like if I was to put anything else in the individual students tab, it'll probably be that. But to be honest, I know I don't think that's necessary at all because the score would tell you that. The score, the overview score, that will tell you that. Because if it's 71.3% positive, then the rest of it will be negative, right? Because for students, there's no amber, it's only red or green.
    **SBD LONDON:** 嗯，来，嗯，呀，嗯，嗯，嗯。
    **Mohammed Yakub:** Um, yeah, so I would say, yeah, basically Um, get rid of this. Okay, so you've got, um, use of skills by gender. So that's like, that's the sort of thing that we'd want here, like to build a toggle here rather than keep it separate, because what we want is we want to do so many different splits that we can't show them all. Um, yeah, so gender is just one of many, many demographics that we want to be able to show.
    **SBD LONDON:** Let
    **Mohammed Yakub:** That toggle would allow us to do that. Yeah, it is very important to have all 3, um, showing at the same time, and then we can have an overall TEF rating here as an extra column. Um, and then What's it called? You can say, yeah, I think that's enough to work with for now. Um,
    **SBD LONDON:** me take these edits away. Push
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** some
    **Mohammed Yakub:** and
    **SBD LONDON:** changes.
    **Mohammed Yakub:** yeah, individual students, all we need is to get it just to this bit here.
    **SBD LONDON:** What do you think of this?
    **Mohammed Yakub:** I like it.
    **SBD LONDON:** Brilliant.
    **Mohammed Yakub:** I think,
    **SBD LONDON:** Okay. Yeah,
    **Mohammed Yakub:** um, what's it called? This is I don't know what— so these are different columns, yeah?
    **SBD LONDON:** we'll just add them. There's a scrolling job.
    **Mohammed Yakub:** Okay, that's fine. But I would say, okay, yeah, okay, so progression, use of skills, earnings. And then, so ultimately, a student, the sort of logic would be if one is positive and okay, we're gonna ignore earnings. We're not gonna report on earnings just because it's very techie with that one. It's using very different data. So let's scrap earnings. We just use progression or use of skills. If both are red, then it's going to be— Teflite will be red. One's red, one green, amber. If both are green, then it's green.
    **SBD LONDON:** You don't want to let the organization configure that.
    **Mohammed Yakub:** Yeah, um,
    **SBD LONDON:** They
    **Mohammed Yakub:** well,
    **SBD LONDON:** can override it. We can give the default.
    **Mohammed Yakub:** yeah, no, so that would be the default. Um, ultimately we can give them the option to override it, but nobody will, right? Um, we can give them the option to do anything they want really, but, um, it doesn't— we don't— there's not really any other way of configuring it than that. Um,
    **SBD LONDON:** In that case, leave it. I'd leave it as it
    **Mohammed Yakub:** yeah.
    **SBD LONDON:** is.
    **Mohammed Yakub:** Um, but, um,
    **SBD LONDON:** Press down on one of the names next to the arrow. Right.
    **Mohammed Yakub:** okay. Yeah, I like it. Um,
    **SBD LONDON:** And press Open Profile on one of them. So this has had a bit of a jig around. Press
    **Mohammed Yakub:** Okay,
    **SBD LONDON:** Notes and Activity. Yeah, so you've got the pop-up at the side, and now you've got everything that's happened with this individual.
    **Mohammed Yakub:** yeah, I like this, I like this. Um, so now if we were to go back to this, because I know we're a bit tight on time, um, what is it called? Then what I would do here is Um, so you have progression, use of skills, earnings. That's fine then. But yeah, we should be able to have— oh yeah, so we've got columns. Um, but I would say don't give them the option of all the columns to X or not to X. Just have Progression, use of skills, earnings, a toggle.
    **SBD LONDON:** Don't give them everything.
    **Mohammed Yakub:** Because the timing maybe, but like this is a bit like, it's a bit messy.
    **SBD LONDON:** Okay, I think, can you drag and drop them in a different order? Like, can you drag earnings next to main reason? I'm just thinking that should be another embedded
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** feature for them.
    **Mohammed Yakub:** No.
    **SBD LONDON:** So for example, they should be able to pick up one column and then drag it to rearrange it how
    **Mohammed Yakub:** Okay.
    **SBD LONDON:** they want.
    **Mohammed Yakub:** Okay. Yeah. If they want to. Yeah. Like if you can easily do that, then sure.
    **SBD LONDON:** Yeah, that's
    **Mohammed Yakub:** Um, yeah,
    **SBD LONDON:** fine. Yeah, so under analytics and under students, Where the students table is, look at the columns at the top, be able to click and drag and rearrange the tabs for that user so that they can view the data how they want to.
    **Mohammed Yakub:** yeah, but, um, preferably, yeah, yeah. So going back to this, like, everything else should generally be fixed, and then they can see, do we just want to look at progression? If you want to look at use of skills, do you want to look at earnings? Or all— sorry,
    **SBD LONDON:** Mm-hmm.
    **Mohammed Yakub:** so remember, earnings, we're not— we're gonna delete But do we just want to look at progression? Do we just want to look at use of skills? Or do we want to
    **SBD LONDON:** Yep.
    **Mohammed Yakub:** look at
    **SBD LONDON:** All
    **Mohammed Yakub:** both?
    **SBD LONDON:** right, press the arrow next to progression. There you go.
    **Mohammed Yakub:** Hide. Yeah, um, but I think there should be an easier way to do that here. Like, um, you can have indicator as a, as a thing, a button here. Indicator, click progression, use of skills, earnings. They can take those 3. I don't like this column thing here. Is this too much going on?
    **SBD LONDON:** Right.
    **Mohammed Yakub:** Um, most of,
    **SBD LONDON:** Okay.
    **Mohammed Yakub:** most of them should be there anyway. And, um, the intervention— well, I guess intervention one's a bit sticky, but, um,
    **SBD LONDON:** It's AI,
    **Mohammed Yakub:** yeah, no, but, um, I'm saying like if the main intervention or the main reason why ever Um, should be related to progression. Then we should have maybe a, um, potentially another one for, for use of skills, but that only shows if use of skills is ticked. Um, if, if progression is ticked, it shows the first one. If use of skills is ticked, it shows the other one. If both are ticked, it shows both. Just like I showed you my my internal one version of this, right? Did I? Um, let me just quickly show you. Um, so this, um, you've got Domusau UK.
    **SBD LONDON:** it's automated.
    **Mohammed Yakub:** Oh yeah, so mode level, that's very important to have. So they should have a filter for that.
    **SBD LONDON:** But I did mode somewhere else, so that'll be full-time, part-time.
    **Mohammed Yakub:** Full-time, part-time, I think
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** just leave it to full-time, part-time. Level, postgraduate, undergraduate.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** And post-title, now look, overall TEF. So that shows intervention about progression, intervention about use of skills. If they've just got progression, it just shows progression intervention. If they just have use of skills, it just shows use of skills intervention. It also has— it should also have a filter showing, do you just want to see red? So obviously for overall, you just want to see red, do you want to see amber as well, do you want to see green, do you want to see all, right?
    **SBD LONDON:** I think the other thing is here, individual students is going to show every single student, or I should say every single profile that's uploaded. There needs to be a selection to say, right, which list of students do you
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** want to view here?
    **Mohammed Yakub:** Oh yeah, of course, that's, um, that's essential. Um,
    **SBD LONDON:** That's something I need.
    **Mohammed Yakub:** yeah, because ultimately each list will probably be sent a few months apart, so they should not all be showing here.
    **SBD LONDON:** You wanna see by cohort or by the custom list that they've created.
    **Mohammed Yakub:** Yeah, yeah.
    **SBD LONDON:** If you go to profiles,
    **Mohammed Yakub:** Profiles.
    **SBD LONDON:** the tab at the menu, sorry. Yeah.
    **Mohammed Yakub:** Oh yeah.
    **SBD LONDON:** Then press lists. Now if you press new list, there you
    **Mohammed Yakub:** Should
    **SBD LONDON:** go.
    **Mohammed Yakub:** I create one?
    **SBD LONDON:** You go for it. I mean, I don't know what it'll do, but it'll do something.
    **Mohammed Yakub:** So ABC, what?
    **SBD LONDON:** No, no. So you type in it like literally what you want. So type in, say it's plain English.
    **Mohammed Yakub:** Okay. Students who are good.
    **SBD LONDON:** And then what would happen is the AI would review what you've typed in and then see where it says all these options and, and ors. It would automatically configure that based on all the conditions that you've said in that plain English message. Makes sense.
    **Mohammed Yakub:** Yeah. Okay.
    **SBD LONDON:** So if you— and maybe so try just type one of the default ones in. If you just try to type a couple of letters and it should pop up with something. Yes.
    **Mohammed Yakub:** Subject is computer. Yeah, yeah, I
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** get it. But, um, So yeah, we could do this, but, um, there should be also like an option of like, uh, use of skills rating, uh, progression rating.
    **SBD LONDON:** Okay, so just— okay, so one of the other conditions for creating a new list should be— what should they be?
    **Mohammed Yakub:** So like, um, use of skills, um, rating,
    **SBD LONDON:** Equals rating equals
    **Mohammed Yakub:** progression rating, um,
    **SBD LONDON:** all of the variables for TEF,
    **Mohammed Yakub:** yeah, even on-track rating. Um,
    **SBD LONDON:** and even the ones that we don't have any record for. So it's easy to identify people that we don't have any information for.
    **Mohammed Yakub:** yeah, um,
    **SBD LONDON:** There are also people that have never engaged with their student, student
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** profile.
    **Mohammed Yakub:** not responded to previous— obviously that would be follow-up as well, but that could also be fun.
    **SBD LONDON:** Yeah. And then never opened or hasn't accessed
    **Mohammed Yakub:** Um,
    **SBD LONDON:** certain tools,
    **Mohammed Yakub:** yeah, um,
    **SBD LONDON:** uh, or hasn't had a— or people that don't have an advisor.
    **Mohammed Yakub:** yeah, um,
    **SBD LONDON:** That's fine.
    **Mohammed Yakub:** but What is it called? Um, I think,
    **SBD LONDON:** I've got plenty to work through here, you know.
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** How
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** do you feel so far about the progression?
    **Mohammed Yakub:** I think this is really good. I think, um, once we start, I guess I don't want to— because I think we've talked a lot of information today, so I don't want to try and do too much in one go. Um,
    **SBD LONDON:** No, I don't
    **Mohammed Yakub:** yeah.
    **SBD LONDON:** see an issue with it. I can't lie, it's just gonna be running in the back. You know, all these changes that you said to me yesterday,
    **Mohammed Yakub:** Yeah,
    **SBD LONDON:** they were done in a matter of 30 minutes.
    **Mohammed Yakub:** really?
    **SBD LONDON:** Yeah. So what I'm
    **Mohammed Yakub:** Okay,
    **SBD LONDON:** going to do now is when we end this phone call, they'll be transcribed. It will review the screen, what we was looking at at the time of us talking about the things. It'll
    **Mohammed Yakub:** um,
    **SBD LONDON:** identify every single task and then it'll go in and make the changes.
    **Mohammed Yakub:** great. Um, obviously there should be, um, so you know how I said indicator here with progression, use of skills, right? Let's see whichever one you want to see, right? Um, obviously there should be mode, level, um, in every tab if you can, but more than level.
    **SBD LONDON:** Yeah.
    **Mohammed Yakub:** And also not only multi-level but also taught or registered.
    **SBD LONDON:** Oh, you're registered.
    **Mohammed Yakub:** Yes, as in
    **SBD LONDON:** What
    **Mohammed Yakub:** taught
    **SBD LONDON:** does that mean?
    **Mohammed Yakub:** or partners. Are you a BNU taught student? Yeah, and it should be taught, registered, or taught or registered, so like both. So like, they could be 3 options because, uh, or
    **SBD LONDON:** So
    **Mohammed Yakub:** I
    **SBD LONDON:** there needs
    **Mohammed Yakub:** guess,
    **SBD LONDON:** to be further delve into the portal then for support with third-party institutions and partner colleges and partner institutions. That needs to go across the board.
    **Mohammed Yakub:** yeah, but obviously that's something that, um, will be like, I guess we, we can discuss that properly later. But, um, it's a case of most people want to know how they're, how for example, BNU is doing without partners and then how we're doing
    **SBD LONDON:** Then
    **Mohammed Yakub:** with,
    **SBD LONDON:** also, yeah, and
    **Mohammed Yakub:** with
    **SBD LONDON:** you
    **Mohammed Yakub:** partners.
    **SBD LONDON:** will want to know, yeah, which partners are bringing them down. So being able to look at the teaching institution. So maybe if we add like teaching institution and then it can be BNU and then we can list the partners as well.
    **Mohammed Yakub:** Yeah,
    **SBD LONDON:** And then the teaching institution will be part of the profile upload when
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** the university goes to upload their data. So one of the tabs— sorry, one of the columns would be institution.
    **Mohammed Yakub:** yeah. Um, I guess, yeah, we can even do that as In the subject or demographic, we can even
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** have
    **SBD LONDON:** I
    **Mohammed Yakub:** an
    **SBD LONDON:** do.
    **Mohammed Yakub:** option
    **SBD LONDON:** I would say that's quite important because that's something
    **Mohammed Yakub:** to have,
    **SBD LONDON:** that people—
    **Mohammed Yakub:** yeah, institution. We can have— so basically instead of subject here, we can see institution. We can see,
    **SBD LONDON:** so the context is one university might also need to review data for partner institutions. This would be sometimes 20 different partners.
    **Mohammed Yakub:** um,
    **SBD LONDON:** Now all of these partners are tracked As separate
    **Mohammed Yakub:** so
    **SBD LONDON:** institutions. I think, yeah, I don't know. I think I'm— yeah, okay.
    **Mohammed Yakub:** sorry, sorry, it shouldn't be institution, it should be, um, Partner, um, partner institution or something like that, or taught. It says—
    **SBD LONDON:** Oh, just partners,
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** partners.
    **Mohammed Yakub:** yeah,
    **SBD LONDON:** No, no, but then the data needs to include— you need to think how would it be and you word it, how would one university word it, and I would say teaching institution. Would you not?
    **Mohammed Yakub:** no
    **SBD LONDON:** How would you edit part by partner?
    **Mohammed Yakub:** partner. Yeah,
    **SBD LONDON:** But
    **Mohammed Yakub:** um,
    **SBD LONDON:** then we've got 20 partners and BNU. What, so what would go in that column for teaching for partner if— let me try to think of the columns when someone uploads a profile for a student. When you do it at the minute, how do you do it for Tableau on your systems?
    **Mohammed Yakub:** um, well, we call them a partner, like they're
    **SBD LONDON:** So
    **Mohammed Yakub:** not another
    **SBD LONDON:** is it
    **Mohammed Yakub:** institution.
    **SBD LONDON:** a Boolean? Is it a Boolean, yes or no?
    **Mohammed Yakub:** A Boolean in terms of, like, is it being your partner? Yeah, but then
    **SBD LONDON:** Yeah. Okay, so
    **Mohammed Yakub:** it
    **SBD LONDON:** we need to
    **Mohammed Yakub:** says
    **SBD LONDON:** be able
    **Mohammed Yakub:** a
    **SBD LONDON:** to
    **Mohammed Yakub:** bit—
    **SBD LONDON:** delve into—
    **Mohammed Yakub:** yes, a Boolean, being your partner, but then you go into, um, which part, like, basically. Oh no, so how it is, there's a column that says being your partner, and
    **SBD LONDON:** yeah,
    **Mohammed Yakub:** then there's another column that says school partner run. Or now college partner run, really. But college partner run will say what college they are in BNU or which partner. Does that make sense? So
    **SBD LONDON:** yeah,
    **Mohammed Yakub:** it has Kate, L&I, and, um, H&S. But on top of that, it's going to have all the different partners there. So that's actually recorded
    **SBD LONDON:** that's
    **Mohammed Yakub:** at
    **SBD LONDON:** difficult because you're turning in one dataset into 2 different variables that you then need to depend on filtering. I'm just thinking for simplicity, why would the profile not be— I know, I know, I'll come back to the point about teaching institution, and then it can be BNU, Magnus, or whatever you call it, Brunel. I just feel like that's the— because school or college or faculty is a separate variation. What you run the risk of doing is creating extra datasets. I don't know, you work in this, innit? I'm just thinking from an administrative perspective what's easier, and it'd be much easier to go into a profile and then next to the student ID's name just see the teaching institution, and you'd see BNU, Magnus, Magna Carta, or whatever you want to call them, Oxford Business School.
    **Mohammed Yakub:** Yeah.
    **SBD LONDON:** I just feel like that's— go on.
    **Mohammed Yakub:** So, yeah, so I think, because obviously in terms of that sort of data, it's something that we don't really deal— I don't really deal with so much at an individual level, but I deal with a lot of data that we have to separate BNU and
    **SBD LONDON:** How
    **Mohammed Yakub:** partners. Or we have to differentiate
    **SBD LONDON:** hot?
    **Mohammed Yakub:** between them, right?
    **SBD LONDON:** Yeah, it's
    **Mohammed Yakub:** So the way we do it is we'll have a BNU partner split that is Boolean, and then you have, you have that college/partner individual partner split as well. But
    **SBD LONDON:** longer enough.
    **Mohammed Yakub:** yeah, but you can then There should be a, you know, when it has another bit here that says, so you'd have subject. Don't put course as a— actually, you can put course if you want. Subject, course. I would put gender, age, ethnicity. As a filter, what I would then say is maybe— actually, no, we can keep that for now. But what I would want to have is mode level be a taught/partner— taught/registered, sorry.
    **SBD LONDON:** Yeah. Sorry, so taught is done by BNU and registered is done by a partner.
    **Mohammed Yakub:** Um,
    **SBD LONDON:** Right. Yeah.
    **Mohammed Yakub:** and, um, what is it called? And then you have some sort
    **SBD LONDON:** Well, okay,
    **Mohammed Yakub:** of like—
    **SBD LONDON:** well, I want to see data then just on Magna Carta.
    **Mohammed Yakub:** yeah, no, so
    **SBD LONDON:** How
    **Mohammed Yakub:** then,
    **SBD LONDON:** do I do that? Yeah.
    **Mohammed Yakub:** so then you'd have, um, now it's for BNU, what you then have, you have top partner split, top registered split, then you'd have, um, what is it called, college/partner And that would have college, the 3 colleges, and on top of that I have all the partners. Now if you just want to see the partners, then you filter this one to just be— to be instead of BNU and partner, you just be partner, and then you just see all the partners. But if you do BNU, then you just see the colleges for that. Does that make sense?
    **SBD LONDON:** It does, but it feels like it's just another box for another— I'm just trying to think simplicity, especially for the organization, because you're going to get people here that aren't familiar with that. I know at the minute when I go to view data, I'll tell you as a non-data person, when I go to see this information, even when it says like PT, yeah, I can work out that it means like part-time, but it's not crystal clear. And especially when it comes to like filtering by the colleges, we've got like, sorry, not colleges, the partners, there's like 20 of them. And some universities, let's think of it, let's not think BNU, In particular, think of any institution. They might have 50 partners, and they might want to filter between—
    **Mohammed Yakub:** Yeah, yeah, no, of course they should, and that's what this allows them to do as well. You've got BNU.
    **SBD LONDON:** Okay, but if you were going to a student profile, should you not see who is teaching that student in their profile straight away?
    **Mohammed Yakub:** Yeah, you should.
    **SBD LONDON:** Let me work on that. Let me try to come up with a—
    **Mohammed Yakub:** Yeah, but try and add like the extra filters I mentioned, I think. But now the problem is I'm thinking of this from a BNU perspective because that's how the data is for BNU. Other institutions'
    **SBD LONDON:** Yeah,
    **Mohammed Yakub:** data
    **SBD LONDON:** I think
    **Mohammed Yakub:** would be different.
    **SBD LONDON:** they're probably a bit cleaner.
    **Mohammed Yakub:** So no, so it'd be different. So it'd be difficult for us to configure a set standard for how partners are shown when they're going to be recorded in different institutions differently. So I
    **SBD LONDON:** Okay,
    **Mohammed Yakub:** think
    **SBD LONDON:** well,
    **Mohammed Yakub:** the easiest thing to do would be to sort of mirror TEF in the sense of hot/registered split, right, for now. And then we can have like the detailed partner split, but like, and we can have that there as well. And then we can see how the different institutions' data comes in, I guess. Whether we need to ask for all this information, which is a lot, is quite a lot we're asking for, but I guess it should be fine.
    **SBD LONDON:** Okay, just open up one profile for me. And I want you to see if there's any— go to all profiles, then press anyone. Okay, is there— press overview. Is there anything here about the student that we are missing?
    **Mohammed Yakub:** So obviously, um, it says school, right?
    **SBD LONDON:** Well, that would depend on the institution, innit?
    **Mohammed Yakub:** Yeah, no, yeah, I know. Um, okay.
    **SBD LONDON:** So should we have an actual— instead of finished, it should be a full date rather than a month and a year, right?
    **Mohammed Yakub:** It should be camp— this should be campus as well.
    **SBD LONDON:** So we need a camp, a teaching location. Yeah. So in personal details, add in—
    **Mohammed Yakub:** Lives in— okay, okay, that's useful, I guess. So we have any other survey responses here?
    **SBD LONDON:** but
    **Mohammed Yakub:** No.
    **SBD LONDON:** yes, all the surveys are at the right-hand side of the profile.
    **Mohammed Yakub:** I'm seeing any of the responses, like you're saying, doing now work in a portfolio. That's what they answered. But I guess we don't need to. But I think that's fine. I think, you know what, I need to get going. My wife's calling
    **SBD LONDON:** Yeah, yeah,
    **Mohammed Yakub:** me.
    **SBD LONDON:** let me push.
    **Mohammed Yakub:** But I think you've got plenty to work with. So let's catch up maybe sometime tomorrow or Friday whenever you've got those changes.
    **SBD LONDON:** I'm gonna, I'm gonna do the changing now because I'm just gonna do some— I've got some work to do this evening now for a campaign I need to set up by 8 AM. I've just been notified of, so I'm online. Just drop a message if there's anything else. I'm gonna take these away now and I'm gonna start
    **Mohammed Yakub:** Yeah,
    **SBD LONDON:** working. Well,
    **Mohammed Yakub:** okay, perfect.
    **SBD LONDON:** I'll be on the move. Is everybody all right?
    **Mohammed Yakub:** Yeah, okay, speak soon then. I'll let you get
    **SBD LONDON:** All
    **Mohammed Yakub:** on
    **SBD LONDON:** right.
    **Mohammed Yakub:** with it.
    **SBD LONDON:** Thank you. Speak
    **Mohammed Yakub:** Okay.
    **SBD LONDON:** soon. Bye-bye.