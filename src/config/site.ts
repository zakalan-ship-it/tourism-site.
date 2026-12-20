/**
 * Company-wide settings. Edit these values — every page reads from here.
 */
export const site = {
  name: 'WellXplore',
  legalName: 'WellXplore Tourism Agency',
  url: 'https://www.wellxplore.com',

  contact: {
    phoneDisplay: '+90 530 143 00 23',
    phoneHref: '+905301430023',
    /** WhatsApp number in international format, digits only (no +, spaces or dashes). */
    whatsapp: '905301430023',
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
  /**
   * Company credentials for the "Credentials" section on Our Story. Empty = not shown.
   * Only fill in values that appear on your official documents.
   */
  company: {
    /** Registered trade title, e.g. '… Turizm Seyahat Acentası Ltd. Şti.' */
    tradeTitle: '',
    taxOffice: '',
    taxNumber: '',
    mersis: '',
    /** TÜRSAB licence group, e.g. 'A'. Shown next to the licence number when filled in. */
    tursabGroup: '',
    /** Where visitors can check the licence. TÜRSAB's agency search lives on this site. */
    tursabVerifyUrl: 'https://www.tursab.org.tr/',
  },

  /**
   * Review platforms. Rating and count are shown ONLY when all three of profileUrl, rating and count
   * are filled in, and must be copied from the live platform page (update them when they change).
   * Individual reviews live in src/data/reviews.ts.
   */
  reviews: {
    google: { profileUrl: '', rating: null as number | null, count: null as number | null },
    tripadvisor: { profileUrl: '', rating: null as number | null, count: null as number | null },
  },

  /**
   * Search engine verification codes: paste only the content="…" value of the meta tag
   * that Google Search Console / Bing Webmaster Tools gives you (HTML tag method).
   */
  verification: { google: '', bing: '' },
  /**
   * Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ'. Empty = no analytics at all.
   * GA4 starts with consent denied and only records after the visitor accepts analytics cookies.
   */
  analytics: { ga4: '' },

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
     * Web3Forms access key (free, web3forms.com). When set, every form is e-mailed to the inbox
     * the key was created for. The key is public by design (it can only send to that inbox).
     */
    web3formsKey: 'a44c165a-b0c8-4f0e-ad4a-932f47f194bf',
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
