/**
 * Analytics helpers. GA4 only loads when site.analytics.ga4 is set (BaseLayout), and it starts
 * with consent denied; the cookie banner grants it. Without GA4 every call here is a no-op.
 */
type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined => (window as unknown as { gtag?: Gtag }).gtag;

/** Send a GA4 event (key events: whatsapp_click, wechat_open, phone_click, email_click, inquiry_submit, transfer_book). */
export function track(name: string, params: Record<string, unknown> = {}) {
  gtag()?.('event', name, { page_path: location.pathname, ...params });
}

/** Apply the visitor's cookie choice to Google consent mode. */
export function applyConsent(choice: { analytics?: boolean; marketing?: boolean }) {
  const g = (v?: boolean) => (v ? 'granted' : 'denied');
  gtag()?.('consent', 'update', {
    analytics_storage: g(choice.analytics),
    ad_storage: g(choice.marketing),
    ad_user_data: g(choice.marketing),
    ad_personalization: g(choice.marketing),
  });
}

const LANDING = 'wx-landing';
/** Remember the first page of the visit and where the visitor came from, so enquiries carry their source. */
export function rememberLanding() {
  try {
    if (!sessionStorage.getItem(LANDING)) sessionStorage.setItem(LANDING, JSON.stringify({ landing: location.href, referrer: document.referrer || '' }));
  } catch { /* storage unavailable */ }
}
export function landingInfo(): { landing?: string; referrer?: string } {
  try { return JSON.parse(sessionStorage.getItem(LANDING) || '{}'); } catch { return {}; }
}

/** Count clicks on WhatsApp, phone, e-mail and WeChat contacts anywhere on the page. */
export function trackContactClicks() {
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest('a, button');
    if (!el) return;
    const href = el.getAttribute('href') || '';
    if (/wa\.me|whatsapp\.com/.test(href)) track('whatsapp_click');
    else if (href.startsWith('tel:')) track('phone_click');
    else if (href.startsWith('mailto:')) track('email_click');
    else if (el.hasAttribute('data-wechat-open')) track('wechat_open');
  });
}
