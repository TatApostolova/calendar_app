# Chicken Calendar

Chicken Calendar is a shared family calendar that helps a household see what’s on, who’s going and when plans overlap. Each person has a colour, so you can scan the whole family’s month or filter it down to one person’s schedule.

**[Private family calendar](https://v0-family-coordination-a11542gzi-tatapostolovas-projects.vercel.app)** · Only my family can sign in. The screenshot demo below uses fictional people and events.

## Screenshot demo

Jamie and Pip are camping from Friday to Sunday. Alex and Max have a football match on Saturday morning and pizza that evening. Selecting Saturday shows all three plans, including the trip that started the day before.

![December calendar with Saturday the 19th selected and three plans in the daily agenda](docs/screenshots/calendar.png)

On mobile, the agenda sits below the month. Opening the football match shows the time, location and guest list. The Responses tab keeps replies with the plan.

<p>
  <img src="docs/screenshots/mobile.png" width="235" alt="Mobile calendar with Saturday’s agenda below the month">
  <img src="docs/screenshots/event.png" width="360" alt="Football match editor with the start and end times, Meadow Park location and attendees">
</p>

### A chicken for each activity

The calendar picks an illustration from the event title, description and location. For Pip’s ballet recital, the chicken puts on a lilac tutu.

<img src="docs/screenshots/ballet.png" width="600" alt="Ballet recital at Sunflower Theatre from 3 to 4:30 pm, with a dancing chicken in a lilac tutu and Alex and Pip attending">

## How it works

- **One calendar, two views.** The [dashboard](components/dashboard/dashboard-content.tsx) filters events once and passes the same results to the monthly calendar and the selected day’s list.
- **Events that cross midnight.** Both views use the same [date calculation](lib/event-days.ts). An event appears on every day it overlaps. A trip ending at midnight on Sunday leaves Sunday free.
- **Fewer edits when plans change.** The [event editor](components/dashboard/event-modal.tsx) preserves the duration when you move the start time. Moving a 90-minute appointment from 2 pm to 3 pm moves its end to 4:30 pm.
- **Shared updates.** The [dashboard page](app/dashboard/page.tsx) loads the initial events on the server. The browser listens for changes through Supabase Realtime.

Built with Next.js App Router, React, TypeScript, Tailwind CSS and Supabase. The interface uses Radix UI primitives and Lucide icons. Date calculations use date-fns.

## Local development

You’ll need Node.js 22, pnpm and a configured Supabase project. This repository does not yet include database migrations or row-level security policies, so a fresh Supabase project alone won’t run the full app.

1. Install dependencies with `pnpm install`.
2. Copy [.env.example](.env.example) to `.env.local` and fill in your development project’s values. Keep the service role key server-side and out of version control.
3. Check that Supabase Auth and Realtime are configured. The app expects `families`, `family_members`, `events`, `event_attendees` and `invitations`. See the [TypeScript types](lib/types.ts) for the fields and relationships.
4. Run `pnpm dev` and open [localhost:3000](http://localhost:3000).

## Copyright and licence

© 2026 Tatiana Apostolova. All rights reserved.

This personal project is public for portfolio review and educational viewing. Please request permission before reusing original code, artwork or branding. See the [copyright notice](LICENSE) for details.
