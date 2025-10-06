// AppShell (Server) — gọi supabase server client, lấy user, truyền xuống client shell
import { createServerSupabaseClient } from '@/lib/supabase/server'
import AppShellClient from './AppShellClient'

export default async function AppShell({ children }: { children: React.ReactNode }) {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return <AppShellClient user={user}>{children}</AppShellClient>
}
