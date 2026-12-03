---
name: repeat-winners
description: Review how the person's posted TikTok slideshows performed in Monoxyde and make new slideshows like the best ones. Use when they ask what worked, which posts did best, for a performance summary, or to make more like a winning post.
---

# Review what performed and make more like it

## Steps

1. **Get the overview.** Call `analytics_summary` with `days` set to 7, 28 or 90 (default 28) and an `accountId` when they asked about one account. It returns views, likes, comments, shares, follower change and a daily views series.
2. **Rank the posts.** Call `analytics_posts` with `sort` (`views` by default; `likes`, `comments`, `shares` or `recent`) and a `limit`. Each item carries the post and its latest counts.
3. **Explain what stands out in plain words.** Name the top posts by title with their numbers, and what they share: the hook, the topic, the number of slides, the format, the account. Only state what the numbers show; do not invent reasons or forecasts.
4. **Make more like the best one, if the person wants that.**
   - Call `slideshows_get` on the winning post to read its slides, caption and the `blueprintId` it was made from.
   - Call `slideshows_plan` with the same `productId` and `blueprintId` (or `inspirationKey`), a new `topic` close to the winner's, and `count`.
   - Write new words for every slide. Keep the winner's shape and angle, never its exact text.
   - Find new photos and build each slideshow with `slideshows_create`, as in the `make-slideshows` skill.
5. **Offer the next step.** Ask whether to schedule the new slideshows (the `schedule-week` skill).

## Rules

- Analytics cover slideshows that went out through Monoxyde to connected TikTok accounts.
- If there are no posted slideshows yet, say so and offer to make the first ones instead.
- Each new slideshow uses one slideshow of the monthly allowance; check `status` when the person asks how many are left.
