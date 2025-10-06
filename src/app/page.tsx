import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import AppShell from '@/components/AppShell'
import HeroSection from '@/components/HeroSection'
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";

export default async function Home() {
  const supabase = await createServerSupabaseClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AppShell>
        <main className="flex-1">
          <HeroSection />
          <Features />
          <Pricing />
          <Testimonials />
        </main>
      </AppShell>
    </div>
  )
}
