// src/app/testimonials/page.tsx
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import TestimonialsClient from "@/components/TestimonialsClient";

export default async function TestimonialsPage() {
  // ✅ Tạo Supabase client server-side
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  // ✅ Nếu chưa đăng nhập → quay lại trang chủ
  if (!session) {
    redirect("/dashboard");
  }

  // ✅ Nếu có session → render giao diện chính
  return (
    <AppShell>
      <TestimonialsClient />
    </AppShell>
  );
}
