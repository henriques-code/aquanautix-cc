import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/sidebar";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-between px-5 md:px-8 py-3 border-b border-border bg-surface">
          <span className="text-xs font-mono-ui text-muted truncate">{user.email}</span>
          <SignOutButton />
        </header>
        <main className="px-5 md:px-8 py-6 md:py-8">{children}</main>
      </div>
    </div>
  );
}
