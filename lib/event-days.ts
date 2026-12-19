import { addDays, format, isSameDay, parseISO, startOfDay } from 'date-fns'
import type { EventWithAttendees } from './types'

export function occursOnDay(event: EventWithAttendees, day: Date) {
  const midnight = startOfDay(day)
  return parseISO(event.start_time) < addDays(midnight, 1) && parseISO(event.end_time) > midnight
}

export function eventTimeLabel(event: EventWithAttendees) {
  const start = parseISO(event.start_time)
  const end = parseISO(event.end_time)
  const sameDay = isSameDay(start, end)
  if (event.all_day && sameDay) return 'All day'
  const pattern = sameDay ? 'h:mm a' : event.all_day ? 'd MMM' : 'd MMM h:mm a'
  return `${event.all_day ? 'All day · ' : ''}${format(start, pattern)} – ${format(end, pattern)}`
}
