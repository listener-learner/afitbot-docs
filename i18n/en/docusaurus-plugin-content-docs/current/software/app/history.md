---
title: "App · Workout history"
sidebar_label: "Workout history"
---

Just finished training? On Home, tap the course name with an arrow in **Last workout**. This card shows only the most recent session in the last seven days. For any other session, follow these steps.

## Find a session by date {/* #by-date */}

Let’s find the Lower Body Basics session that started at 8 am on December 25.

<div className="af-app-steps">
<figure className="af-app-shot">

![Training Records below the Health Data card in Profile](/img/afitbot/app/records-entry-en.webp)

<figcaption><strong>1. Open your full history.</strong> Tap Profile at the bottom and choose Training Records below Health Data.</figcaption>
</figure>
<figure className="af-app-shot">

![Lower Body Basics appears on December 25 from 08:00 to 08:30](/img/afitbot/app/record-list-en.webp)

<figcaption><strong>2. Match the start time.</strong> The list opens to this month. Tap the course card for 08:00 on the 25th. Use the start times to tell sessions on the same day apart.</figcaption>
</figure>
</div>

<figure className="af-app-shot">

![December 2026 in the middle row of Select Month with Confirm at the bottom right](/img/afitbot/app/month-en.webp)

<figcaption><strong>Find a different month.</strong> Tap the year and month at the top. Scroll each column and tap Confirm, or use Previous Month and Next Month.</figcaption>
</figure>

Pull down to refresh the list. Scroll to the bottom to load more records.

You can also select a past date in **Home → Training Calendar**. A completed course opens its result. A course marked **Not Completed** opens its details. **View more training records** shows that date only. To switch months, open **Profile → Training Records** instead.

## Read the results {/* #results */}

<div className="af-app-steps">
<figure className="af-app-shot">

![The Lower Body Basics result shows 190 calories and a 30-minute duration](/img/afitbot/app/summary-en.webp)

<figcaption><strong>1. Check the session.</strong> Look at the name and start time. This workout ran from 08:00 to 08:30, lasted 30 minutes and burned 190 kcal.</figcaption>
</figure>
<figure className="af-app-shot">

![Smith Squat set 2 shows 8 of 10 reps at 15 of 20 kg, and set 3 was skipped](/img/afitbot/app/results-en.webp)

<figcaption><strong>2. Scroll to Exercise Details.</strong> For more than three exercises, tap View All Exercise Details. Each set shows the actual value first and the planned value after the slash.</figcaption>
</figure>
</div>

Read the two lines in the highlighted second set separately.

- 8 / 10 reps means you completed eight of the ten planned reps. Timed exercises show seconds.
- 15 / 20 kg means the actual weight was 15 kg and the planned weight was 20 kg.
- Sets marked **Skipped** do not count toward [strength training volume](/docs/software/app/analysis#strength). A double dash (--) indicates missing data.

If heart rate data is available, check the average and maximum. Depending on the session and your permissions, you may also see AI training advice, muscle status, a movement review and training feedback.

## If a workout appears only on the training display {/* #missing */}

1. Confirm the workout has ended. Scheduling a course alone does not create a result.
2. Check the accounts and network connections on both devices and the date shown on your phone. If you recently changed time zones or trained near midnight, check adjacent dates too.
3. Pull down in **Training Records** to refresh. If only the exercise details failed to load, tap **Failed to load. Tap to retry** in that section.

If the record is still missing, keep the data on both devices and [check sync](/docs/support/connection) before clearing the cache or uninstalling the app.
