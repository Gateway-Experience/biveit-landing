// The landing site's constants. PRICING, NEW_PROJECT_IDEA_PARAM and LANGUAGE_PARAM also exist in the app (biveit-frontend
// src/utils/constants.ts): keep them in step by hand. PRICING is what the pricing cards and the FAQ quote.

const APP_NAME = 'Biveit';

// The languages the landing page is published in. Each gets its own address: English at `/`, the others at
// `/<code>/` (see pages/[lang]). `name` is the language's own name for itself, so people can spot theirs.
// `htmlLang` / `ogLocale` are what search engines and link previews read.
const LANGUAGES = [
  { code: 'en', name: 'English', htmlLang: 'en', ogLocale: 'en_US' },
  { code: 'vi', name: 'Tiếng Việt', htmlLang: 'vi', ogLocale: 'vi_VN' },
  { code: 'ko', name: '한국어', htmlLang: 'ko', ogLocale: 'ko_KR' },
  { code: 'zh', name: '简体中文', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'ja', name: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP' },
  { code: 'ru', name: 'Русский', htmlLang: 'ru', ogLocale: 'ru_RU' },
] as const;

type LanguageCode = typeof LANGUAGES[number]['code'];

const DEFAULT_LANGUAGE: LanguageCode = 'en';

// What Biveit costs, in USD (formatted for display by services/pricing).
//   oneTimePrice     pay once: the site's code to host yourself, plus the AI assistant for a month
//   monthlyPrice     subscription, billed monthly: we host and deploy it, the AI assistant stays on
//   yearlyPrice      the same subscription, billed yearly
//   yearlyFreeDomainMaxPrice  on the yearly plan, a domain at this yearly price or less gets its first year free
//                             (one per site, then its normal price); a dearer one gets nothing off
//                             (biveit-backend's DOMAIN_PRICE_POINTS, `discountable`)
const PRICING = {
  oneTimePrice: 19,
  monthlyPrice: 19,
  yearlyPrice: 159,
  // The subscriptions' prices outside the sale, shown crossed out next to the ones above (display only: the app charges
  // the prices above). null = that plan isn't on sale. salePercentOff: what the sale tag says ("30% off"); null = none.
  monthlyRegularPrice: 29 as number | null,
  yearlyRegularPrice: 229 as number | null,
  salePercentOff: 30 as number | null,
  domainFromPrice: 10,
  yearlyFreeDomainMaxPrice: 20,
};

// The query param that carries a site idea into the app's new-project form (/projects?idea=...: the app opens the
// form with it filled in).
// Must match NEW_PROJECT_IDEA_PARAM in the app.
const NEW_PROJECT_IDEA_PARAM = 'idea';

// The query param that opens the app in a given language (?lng=vi), so a visitor reading a non-English page stays in
// that language in the app (which then remembers it). Must match LANGUAGE_PARAM in the app.
const LANGUAGE_PARAM = 'lng';

// Example site ideas, as i18n keys: typed out as a hint in the hero's prompt box.
const EXAMPLE_IDEA_KEYS = ['auth_showcase_prompt_1', 'auth_showcase_prompt_2', 'auth_showcase_prompt_3', 'auth_showcase_prompt_4'];

// The app's readable "someone's signed in here" cookie (biveit-backend's SIGNED_IN_COOKIE, set for the whole
// biveit.com domain). Seeing it, the page sends the visitor on to the app before drawing anything (layouts/Base.astro).
const SIGNED_IN_COOKIE = 'biveit_signed_in';

// First visits get a language by where the visitor seems to be (we're based in Vietnam): one whose device is set to a
// Vietnam time zone is sent from the English page at `/` on to the Vietnamese one (layouts/Base.astro). A language
// picked from the header's menu is kept under LANGUAGE_CHOICE_STORAGE_KEY and always wins over that guess. Same rule
// as the app's (biveit-frontend utils/common isLikelyInVietnam).
const VIETNAM_TIME_ZONES = ['Asia/Ho_Chi_Minh', 'Asia/Saigon'];
const LANGUAGE_CHOICE_STORAGE_KEY = 'biveit:landing-language';

export {
  LANGUAGE_CHOICE_STORAGE_KEY,
  VIETNAM_TIME_ZONES,
  APP_NAME,
  LANGUAGES,
  DEFAULT_LANGUAGE,
  PRICING,
  NEW_PROJECT_IDEA_PARAM,
  LANGUAGE_PARAM,
  EXAMPLE_IDEA_KEYS,
  SIGNED_IN_COOKIE,
};
export type { LanguageCode };
