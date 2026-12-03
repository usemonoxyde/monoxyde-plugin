---
name: schedule-week
description: Plan and schedule a week of TikTok slideshow posts with Monoxyde across the person's connected TikTok accounts. Use when they ask to schedule, plan a posting calendar, fill the week, post now, or see what is going out.
---

# Schedule a week of posts

Scheduling and publishing reach the person's real TikTok account. Only schedule the slideshows, accounts and times they asked for, and say exactly what you scheduled.

## Steps

1. **See what is connected.** Call `tiktok_accounts`. If no account is connected, give the person the link from `tiktok_connect`: connecting TikTok is theirs to do in the browser. Do not retry.
2. **See what is already booked.** Call `calendar` with `from` and `to` covering the week (ISO 8601; without an offset a time is the person's local time).
3. **Find slideshows to post.** Call `slideshows_list` with `status: "draft"`, and `productId` when they have more than one product. When there are not enough drafts, make more with the `make-slideshows` skill first.
4. **Propose the plan before you schedule.** List each slideshow, account and time in one short table and ask the person to confirm, unless they already gave the slots. A sensible default is one to three posts a day per account, at different hours. TikTok allows 5 posts a day per account.
5. **Schedule.** For each confirmed slot call `slideshows_schedule` with `id`, `time` and `accountId`.
   - `postMode` defaults to `draft`: at that time the post lands in the TikTok app's drafts, where the person adds music and posts it. Use `direct` only when the person asks for the post to go out publicly on its own.
   - Set `privacyLevel` only when they ask for one.
6. **Confirm.** Call `calendar` for the same week again and report what is scheduled, per account and day.

## Other requests

- "Post it now": `slideshows_publish` with `id` and `accountId`. It also defaults to TikTok drafts.
- "Take it off the calendar": `slideshows_unschedule` with the `id`. The slideshow goes back to drafts.
- "Move it": `slideshows_unschedule`, then `slideshows_schedule` with the new time.
- Videos the person uploaded in the web app work the same way with `videos_list`, `videos_schedule`, `videos_unschedule` and `videos_publish`.

## Rules

- Never schedule or publish a slideshow the person did not ask you to post.
- Delete nothing unless asked; deleting is permanent.
- Monoxyde posts only to TikTok.
