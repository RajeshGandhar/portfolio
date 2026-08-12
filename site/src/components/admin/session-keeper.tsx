"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps an admin session alive by exchanging the refresh token for a
 * fresh access token before the current one expires.
 *
 * The access token lasts 15 minutes. Without this, an admin editing a
 * long form was silently signed out mid-edit and every save failed
 * with a 401.
 *
 * Refreshing is deliberately conditional rather than a blind timer:
 *
 *  - only while the tab is visible, so background tabs do not hold a
 *    session open indefinitely;
 *  - on returning to a tab that has been hidden past the interval,
 *    since the timer is unreliable when throttled;
 *  - never more often than MIN_GAP_MS, so a visibility flurry cannot
 *    hammer the endpoint.
 *
 * Tokens are never touched here. The endpoint sets an httpOnly
 * cookie; this component only triggers it and reads the status code.
 */

const REFRESH_EVERY_MS = 13 * 60 * 1000; // access token is 15m
const MIN_GAP_MS = 60 * 1000;

export function AdminSessionKeeper() {
  const router = useRouter();
  const lastRefresh = useRef(0);
  const inFlight = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const refresh = async () => {
      if (cancelled || inFlight.current) return;
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastRefresh.current < MIN_GAP_MS) return;

      inFlight.current = true;
      try {
        const res = await fetch("/api/auth/refresh", {
          method: "POST",
          credentials: "same-origin",
        });

        if (cancelled) return;
        lastRefresh.current = Date.now();

        if (res.status === 401) {
          // The refresh token is gone or expired — the session is
          // genuinely over. Send the admin to sign in rather than
          // leaving them on a page whose every action will 401.
          // replace(), not push(): the expired admin page must not
          // sit in history for the back button to return to.
          router.replace("/login");
        }
        // Any other non-OK status (429, 5xx) is transient: leave the
        // current access token alone and try again next tick.
      } catch {
        // Offline or a dropped request. Nothing to do — the next
        // interval will retry.
      } finally {
        inFlight.current = false;
      }
    };

    const timer = setInterval(refresh, REFRESH_EVERY_MS);

    const onVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router]);

  return null;
}
