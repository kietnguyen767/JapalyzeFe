import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AppShell from "@/components/AppShell";

export default async function MainAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Nếu chưa login thì chuyển hướng về trang login
  if (!user) {
    redirect("/auth?tab=login");
  }

  // Nếu login rồi thì render AppShell bao quanh children
  return <AppShell>{children}</AppShell>;
}

