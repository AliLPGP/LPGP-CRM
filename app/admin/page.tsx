import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { listProfiles } from "@/lib/crm";
import { initials } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { InitialsField } from "@/components/admin-initials";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — LPGP Intelligence" };

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") {
    return (
      <div className="mx-auto max-w-2xl px-4 md:px-6 lg:px-8 py-16 text-center">
        <ShieldAlert className="mx-auto h-8 w-8 text-muted-foreground" />
        <h1 className="mt-3 text-xl font-semibold">Admins only</h1>
        <p className="mt-1 text-muted-foreground">
          You need an admin role to manage the team. An existing admin can grant it (set your email in{" "}
          <code className="font-mono text-xs">ADMIN_EMAILS</code> or{" "}
          <code className="font-mono text-xs">profiles.role = &apos;admin&apos;</code>).
        </p>
        <Link href="/database" className="mt-4 inline-block text-sm text-primary hover:underline">
          Back to the command centre
        </Link>
      </div>
    );
  }

  const profiles = await listProfiles();

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-8 space-y-8">
      <PageHeader
        eyebrow="Admin"
        title="Team"
        description="Everyone who can sign in, and each person's initials."
      />

      {/* Team */}
      <section className="sheen rounded-xl border bg-card p-5">
        <h2 className="font-semibold mb-3">Team ({profiles.length})</h2>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => (
            <li key={p.id} className="flex items-center gap-2.5 rounded-lg border px-3 py-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground text-[11px] font-semibold">
                {p.initials || initials(p.full_name ?? p.email ?? "?")}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{p.full_name ?? "Unnamed"}</div>
                <div className="text-xs text-muted-foreground truncate">{p.email}</div>
              </div>
              <div className="ml-auto flex shrink-0 items-center gap-2">
                <InitialsField profileId={p.id} initials={p.initials} canEdit />
                {p.role === "admin" ? (
                  <span className="rounded border px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    ADMIN
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Add teammates in Supabase → Authentication → Users; they appear here on first sign-in.
          The initials box is what the ops panel stamps on their deals — set it to match, and
          &ldquo;signed by JS&rdquo; becomes &ldquo;signed by John Smith&rdquo; everywhere.
        </p>
      </section>

    </div>
  );
}
