"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { enter } from "../actions";

/** The password goes into the same field that visitors use for their idea on the home page */
export function LoginForm() {
  const [result, action, busy] = useActionState(enter, {});
  const [show, setShow] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // On a computer you can type at once. On a phone this would open the keyboard over the page.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!result.error) return;
    input.current?.focus({ preventScroll: true });
    if (document.documentElement.dataset.motion === "on")
      form.current?.animate({ translate: ["0", "-0.75rem", "0.625rem", "-0.375rem", "0.25rem", "0"] }, 450);
  }, [result]);

  return (
    <>
      {result.error && !busy && (
        <p role="alert" className="login-say">
          {result.error}
        </p>
      )}
      <form ref={form} action={action} className="field">
        <button
          type="button"
          className="eye"
          aria-label="Show the password"
          aria-pressed={show}
          onClick={() => setShow(!show)}
        >
          <Icon name="eye" />
        </button>
        <input
          ref={input}
          name="password"
          type={show ? "text" : "password"}
          aria-label="Password"
          placeholder="Password"
          autoComplete="current-password"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        <button className="btn" disabled={busy}>
          {busy ? (
            <>
              <span className="gear" /> Checking
            </>
          ) : (
            <>
              Log in
              <Icon name="out" />
            </>
          )}
        </button>
      </form>
    </>
  );
}
