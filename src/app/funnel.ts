// Ad-funnel instrumentation for the Reddit test. Fire-and-forget: a lost
// event just means one row missing from a campaign's numbers, never a
// broken page. UTM tags are captured once per browser (first-touch) and
// carried through every event, including the eventual Stripe unlock.

const ANON_KEY = "ajde-anon";
const UTM_KEY = "ajde-utm";

function anonId(): string {
  let id = localStorage.getItem(ANON_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(ANON_KEY, id);
  }
  return id;
}

export interface Utm {
  utmSource?: string;
  utmCampaign?: string;
  utmContent?: string;
}

export function captureUtm(): void {
  const params = new URLSearchParams(window.location.search);
  const source = params.get("utm_source");
  if (!source) return;
  // First-touch only: don't overwrite the campaign that actually brought
  // them here if they click something internal with its own params later.
  if (localStorage.getItem(UTM_KEY)) return;
  const utm: Utm = {
    utmSource: source,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    utmContent: params.get("utm_content") ?? undefined,
  };
  localStorage.setItem(UTM_KEY, JSON.stringify(utm));
}

export function getUtm(): Utm {
  try {
    const raw = localStorage.getItem(UTM_KEY);
    return raw ? (JSON.parse(raw) as Utm) : {};
  } catch {
    return {};
  }
}

export function track(type: string): void {
  const utm = getUtm();
  void fetch("/api/event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ anonId: anonId(), type, ...utm }),
  }).catch(() => {
    // Best-effort; a missed funnel event never blocks the user.
  });
}

export function trackOnce(type: string): void {
  const key = `ajde-once-${type}`;
  if (localStorage.getItem(key)) return;
  localStorage.setItem(key, "1");
  track(type);
}

export { anonId };
