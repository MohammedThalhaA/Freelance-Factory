import { redirect } from "next/navigation";
import type { CSSProperties } from "react";
import { ServiceIcon, Sparks } from "@/components/icons";
import { MotionButton } from "@/components/motion";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import { Heading } from "@/components/words";
import { SHORTEST, isLoggedIn, isSetUp } from "@/lib/admin/auth";
import { LoginForm } from "./form";

export const dynamic = "force-dynamic";

const badges = [
  ["Website", 202],
  ["App", 222],
  ["Software", 319],
  ["Video editing", 338],
] as const;

/** Made from the same parts as the first screen of the home page */
export default async function LoginPage() {
  if (await isLoggedIn()) redirect("/admin");
  return (
    <div className="login">
      <Nav />
      <main id="main" className="hero">
        <span className="hello">
          Hello!
          <Sparks className="text-orange-deep" />
        </span>
        <Heading as="h1" now>
          Welcome back{" "}
          <span className="line">
            to the <span className="hot">factory</span>
          </span>
        </Heading>
        <p className="sub">Log in to add projects and write blog posts.</p>
        <div className="stage">
          <div className="disc" />
          <Robot />
        </div>
        {badges.map(([name, angle]) => (
          <span key={name} className="badge" style={{ "--a": `${angle}deg` } as CSSProperties} aria-hidden="true">
            <ServiceIcon name={name} />
          </span>
        ))}
        <div className="side top-[20rem] left-(--pad) w-[15rem]">
          <strong>Projects</strong>
          <p>Show the work you have finished</p>
        </div>
        <div className="side right top-[20rem] right-(--pad) w-[15rem] !text-right">
          <strong>Blog posts</strong>
          <p>Write what your customers ask about</p>
        </div>
        <MotionButton />
        <div className="pair">
          {isSetUp() ? (
            <LoginForm />
          ) : (
            <p className="login-off">
              Login is not set up yet. Add <code>ADMIN_PASSWORD</code> with at least {SHORTEST} letters, in Vercel under
              Settings, Environment Variables, or in <code>.env.local</code> on your computer. Then start the site
              again.
            </p>
          )}
        </div>
      </main>
      <div className="dark login-foot">
        <p>Only for the Freelance Factory team. You stay logged in on this device for 7 days.</p>
      </div>
    </div>
  );
}
