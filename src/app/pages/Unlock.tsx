import { useEffect, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { useApp } from "../store";
import { api } from "../api";
import { anonId, getUtm, track } from "../funnel";

export function Unlock() {
  const { user } = useApp();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!user) return null;

  if (user.unlocked) {
    return (
      <div className="page unlock">
        <PageHeader title="Unlock" />
        <div className="card prose">
          <p>You already have the full course. Nothing to unlock.</p>
        </div>
      </div>
    );
  }

  const buy = async () => {
    setBusy(true);
    setError(null);
    track("checkout_started");
    try {
      const res = await api.checkout({ anonId: anonId(), ...getUtm() });
      if (res.url) {
        window.location.href = res.url;
      } else {
        setError(res.error ?? "Checkout is not available right now.");
        setBusy(false);
      }
    } catch {
      setError("Couldn't reach checkout. Try again in a moment.");
      setBusy(false);
    }
  };

  return (
    <div className="page unlock">
      <PageHeader title="Unlock the full course" />
      <div className="card prose unlock-card">
        <p>
          Modules 0 and 1 are free - the alphabet, and the first real grammar (сум, questions,
          negation). That's the method working. The rest of the course - wanting and having,
          descriptions, people, time, questions, and a full reading passage at the end - unlocks
          once, for good.
        </p>
        <div className="unlock-price">$29 <span>one time, not a subscription</span></div>
        {user.isGuest ? (
          <>
            <a className="btn btn-primary btn-google" href="/api/auth/login">
              Sign in with Google to unlock
            </a>
            <p className="unlock-fine">
              Your progress so far carries over - signing in attaches it to your account, it
              doesn't start you over.
            </p>
          </>
        ) : (
          <button className="btn btn-primary" onClick={buy} disabled={busy}>
            {busy ? "Redirecting to checkout…" : "Unlock modules 2-7"}
          </button>
        )}
        {error && <p className="unlock-error">{error}</p>}
        <p className="unlock-fine">
          14-day refund, no questions asked, as long as you haven't finished module 3 yet. Email
          the address on the receipt.
        </p>
      </div>
    </div>
  );
}

export function UnlockSuccess() {
  const { refresh } = useApp();
  useEffect(() => {
    track("unlock_seen");
    void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="page unlock">
      <PageHeader title="You're unlocked" />
      <div className="card prose">
        <p>Thanks - the rest of the course is open. Браво!</p>
        <a className="btn btn-primary" href="/">Back to lessons</a>
      </div>
    </div>
  );
}
