import { DEFAULT_LANGUAGE, LANGUAGE_PARAM, LANGUAGES, NEW_PROJECT_IDEA_PARAM } from 'src/utils/constants';

// Where the biveit web app lives (log in, the projects, the full pricing page and the policy pages are all there) and its
// API. Set per environment in .env (see .env.example); PUBLIC_ means Astro bakes them into the page.
const APP_URL = import.meta.env.PUBLIC_APP_URL ?? '';
const API_BASE_URL = import.meta.env.PUBLIC_API_BASE_URL ?? '';

// Every "start" button: the app's project list. Visitors who aren't signed in get sent through Log in first
// and land there afterwards.
const APP_START_URL = `${APP_URL}/projects`;
const APP_PRICING_URL = `${APP_URL}/pricing`;
const APP_TERMS_URL = `${APP_URL}/terms-of-service`;
const APP_PRIVACY_URL = `${APP_URL}/privacy-policy`;
const APP_COOKIE_POLICY_URL = `${APP_URL}/cookie-policy`;
// The app's Contact us form, open to visitors too.
const APP_CONTACT_URL = `${APP_URL}/contact`;
// The app's "who am I": 200 with the user when signed in, 401 otherwise. Used to send signed-in users
// straight into the app (layouts/Base.astro).
const API_ME_URL = `${API_BASE_URL}/me`;

// [Pure] Log in, then on to the project list with `idea` in the URL: the app opens its new-project form with
// it already filled in (the hero's prompt box). Someone already signed in goes straight through the login page.
function buildLoginWithIdeaUrl(idea: string) {
  const projectsPath = `/projects?${new URLSearchParams({ [NEW_PROJECT_IDEA_PARAM]: idea })}`;
  return `${APP_URL}/login?${new URLSearchParams({ next: projectsPath })}`;
}

// [Pure-ish] `url` (a link into the app) with the page's language added, so the app opens in it. Not on English
// pages: English at `/` is just the default, not a choice, and shouldn't override a language picked in the app
// earlier. The page's language is read off <html lang> (layouts/Base.astro), so any page or island can use this.
function withPageLanguage(url: string) {
  const pageLanguage = LANGUAGES.find(language => language.htmlLang === document.documentElement.lang)?.code;
  if (!pageLanguage || pageLanguage === DEFAULT_LANGUAGE) {
    return url;
  }
  const target = new URL(url, window.location.href);
  target.searchParams.set(LANGUAGE_PARAM, pageLanguage);
  return target.href;
}

export {
  APP_URL,
  APP_START_URL,
  APP_PRICING_URL,
  APP_TERMS_URL,
  APP_PRIVACY_URL,
  APP_COOKIE_POLICY_URL,
  APP_CONTACT_URL,
  API_ME_URL,
  buildLoginWithIdeaUrl,
  withPageLanguage,
};
