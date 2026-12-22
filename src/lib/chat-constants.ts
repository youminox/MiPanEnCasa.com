export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mipanencasa-chat";

export const OPEN_CHAT_EVENT = "mpec:open-chat";

export function trackAmazonAffiliateClick(payload: {
  articleSlug?: string;
  productTitle?: string;
  cluster?: string;
  targetUrl: string;
}) {
  if (typeof window === "undefined") return;
  try {
    const visitorId = localStorage.getItem("mpec_visitor_id") || "mpec-anon";
    const sessionId = sessionStorage.getItem("mpec_chat_session_id") || null;
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: payload.articleSlug || null,
        article_title: payload.productTitle || null,
        category: payload.cluster || null,
        target_url: payload.targetUrl,
        page_url: window.location.href,
      }),
    }).catch(() => {});
  } catch {
    // non-blocking telemetry
  }
}
