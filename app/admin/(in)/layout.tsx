import type { ReactNode } from "react";
import { MotionButton } from "@/components/motion";
import { mustBeLoggedIn } from "@/lib/admin/auth";
import { hasDatabase } from "@/lib/database";
import { NotSeen } from "@/components/seen";
import { AdminNav } from "./admin-nav";

export const dynamic = "force-dynamic";

export default async function InLayout({ children }: { children: ReactNode }) {
  await mustBeLoggedIn();
  return (
    <>
      <AdminNav />
      <NotSeen />
      <main id="main">
        {!hasDatabase() && (
          <p role="alert" className="admin-error mx-(--pad) mt-8">
            Saving does not work yet. Connect the database in Vercel, so that DATABASE_URL is set, then deploy again.
          </p>
        )}
        {children}
      </main>
      <div className="flex justify-center py-8">
        <MotionButton />
      </div>
    </>
  );
}
