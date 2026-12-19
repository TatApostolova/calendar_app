import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DashboardContent } from '@/components/dashboard/dashboard-content'
import { addDays, endOfMonth, endOfWeek, startOfMonth, startOfWeek } from 'date-fns'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Get the user's family membership
  const { data: membership } = await supabase
    .from('family_members')
    .select('*, families(*)')
    .eq('user_id', user.id)
    .single()

  // If user has no family, redirect to setup
  if (!membership) {
    redirect('/setup')
  }

  // Get all family members
  const { data: familyMembers } = await supabase
    .from('family_members')
    .select('*')
    .eq('family_id', membership.family_id)
    .order('name')

  const currentMonth = new Date()
  const monthStart = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 })
  const monthEnd = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 })

  const { data: events } = await supabase
    .from('events')
    .select(`
      *,
      event_attendees (
        *,
        family_member:family_members (*)
      ),
      creator:family_members!events_created_by_fkey (*)
    `)
    .eq('family_id', membership.family_id)
    // Include boundary days when the browser and server use different time zones.
    .gt('end_time', addDays(monthStart, -1).toISOString())
    .lte('start_time', addDays(monthEnd, 1).toISOString())
    .order('start_time')

  return (
    <DashboardContent
      family={membership.families}
      currentMember={membership}
      familyMembers={familyMembers || []}
      initialEvents={events || []}
    />
  )
}
