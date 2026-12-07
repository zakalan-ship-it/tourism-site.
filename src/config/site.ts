/**
 * Company-wide settings. Edit these values — every page reads from here.
 */
export const site = {
  name: 'WellXplore',
  legalName: 'WellXplore Tourism Agency',
  url: 'https://www.wellxplore.com',

  contact: {
    // PLACEHOLDERS — replace with the real details before launch.
    phoneDisplay: '+90 212 000 00 00',
    phoneHref: '+902120000000',
    /** WhatsApp number in international format, digits only (no +, spaces or dashes). */
    whatsapp: '905000000000',
    email: 'info@wellxplore.com',
    address: {
      line1: 'Hürriyet Mah. Mahmutbey Cad. No: 17/506',
      line2: '34188 Bahçelievler, Istanbul',
      country: 'Türkiye',
    },
    hours: 'Mon–Sat 09:00–19:00 (GMT+3)',
    /** Map links (no embeds are loaded). Google Maps is blocked in mainland China, so /zh/ uses Amap. */
    mapUrl: 'https://maps.google.com/?q=H%C3%BCrriyet+Mah.+Mahmutbey+Cad.+No%3A17+Bah%C3%A7elievler+Istanbul',
    mapUrlZh: 'https://uri.amap.com/search?keyword=Mahmutbey%20Cad.%2017%20Bah%C3%A7elievler%20Istanbul',
    /**
     * WeChat ID shown on the Chinese pages (WhatsApp is blocked in mainland China).
     * Add a QR code image at src/assets/brand/wechat-qr.png and it appears automatically.
     */
    wechatId: '',
  },

  /** TÜRSAB travel-agency licence, e.g. 'A-0000'. Shown in the footer and on Our Story when filled in. */
  licence: '18365',

  /** Profile URLs. International channels show on /en/, Chinese channels on /zh/. Empty = hidden. */
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    tripadvisor: '',
    xiaohongshu: '', // 小红书 (RedNote)
    douyin: '', // 抖音
    weibo: '', // 微博
  },

  /** Currency used for all displayed prices. */
  currency: 'USD',

  forms: {
    /**
     * Where inquiry, transfer, contact and newsletter forms are POSTed (JSON).
     * Works with Formspree, Getform, Netlify Functions or your own API.
     * Leave empty to let visitors send their inquiry by WhatsApp or e-mail instead.
     */
    endpoint: '',
    newsletterEndpoint: '',
  },
} as const;

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
