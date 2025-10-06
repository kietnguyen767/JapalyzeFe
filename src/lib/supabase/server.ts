// server.ts — server-only supabase helper
import 'server-only'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'


export async function createServerSupabaseClient() {
	const cookieStore = await cookies()

	return createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			// cung cấp interface cookies cho supabase server client (đọc cookie auth)
			cookies: {
				get(name: string) {
					return cookieStore.get(name)?.value
				},
			},
		}
	)
}