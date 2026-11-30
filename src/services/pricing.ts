import { PRICING } from 'src/utils/constants';

// [Pure] A USD amount the way the user's language writes money ("$19", "19 US$", "19 $"...), without
// cents when there are none.
function formatUsd(amount: number, language?: string) {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

// [Pure] The prices ready to show, as i18n params — every price text takes the same ones:
//   oneTimePrice     the one-time price (code + a month of the AI assistant)
//   monthlyPrice     the monthly subscription
//   yearlyPrice      the yearly subscription
//   yearlyPerMonth   the yearly one spread over 12 months ("$13.25")
//   yearlySaving     how much yearly saves over 12 monthly payments ("30%")
//   domainFromPrice  the cheapest domain, per year
//   freeDomainMaxPrice  on yearly, the dearest domain whose first year is free
//   monthlyRegularPrice, yearlyRegularPrice  the prices outside the sale, crossed out beside them ('' with no sale)
function getPriceLabels(language?: string) {
  const yearlySaving = 1 - PRICING.yearlyPrice / (PRICING.monthlyPrice * 12);
  const formatRegular = (amount: number | null) => (amount === null ? '' : formatUsd(amount, language));
  return {
    monthlyRegularPrice: formatRegular(PRICING.monthlyRegularPrice),
    yearlyRegularPrice: formatRegular(PRICING.yearlyRegularPrice),
    oneTimePrice: formatUsd(PRICING.oneTimePrice, language),
    monthlyPrice: formatUsd(PRICING.monthlyPrice, language),
    yearlyPrice: formatUsd(PRICING.yearlyPrice, language),
    yearlyPerMonth: formatUsd(Math.round(PRICING.yearlyPrice / 12 * 100) / 100, language),
    yearlySaving: new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 0 }).format(yearlySaving),
    domainFromPrice: formatUsd(PRICING.domainFromPrice, language),
    freeDomainMaxPrice: formatUsd(PRICING.yearlyFreeDomainMaxPrice, language),
  };
}

// The ways to pay, as the pricing section's cards show them, in card order: the two subscriptions either side of
// the best value, so it sits in the middle, and just the code last. A copy of the app's PLANS (biveit-frontend
// src/services/pricing.ts, which has them lightest commitment first): keep the two in step by hand. Text is i18n
// keys taking getPriceLabels' params:
//   priceParam  which of getPriceLabels' prices is the plan's
//   noteKey     an extra line under the price (yearly's per-month and saving)
//   domainKey   what the domain costs on this plan — for the subscriptions, a separate item on top of the plan
//   isBestValue highlighted, with a "Best value" tag
//   regularPriceParam  which of getPriceLabels' prices is its price outside the sale (null: never on sale)
const PLANS = [
  {
    id: 'monthly',
    nameKey: 'landing_pricing_plan_monthly_name',
    taglineKey: 'landing_pricing_plan_monthly_tagline',
    priceParam: 'monthlyPrice',
    regularPriceParam: 'monthlyRegularPrice',
    periodKey: 'landing_pricing_period_month',
    noteKey: null,
    featureKeys: ['landing_pricing_feature_hosting', 'landing_pricing_feature_domain_help', 'landing_pricing_feature_ai_always'],
    domainKey: 'landing_pricing_domain_extra',
    isBestValue: false,
  },
  {
    id: 'yearly',
    nameKey: 'landing_pricing_plan_yearly_name',
    taglineKey: 'landing_pricing_plan_yearly_tagline',
    priceParam: 'yearlyPrice',
    regularPriceParam: 'yearlyRegularPrice',
    periodKey: 'landing_pricing_period_year',
    noteKey: 'landing_pricing_yearly_note',
    featureKeys: ['landing_pricing_feature_everything_monthly', 'landing_pricing_feature_free_domain'],
    domainKey: 'landing_pricing_domain_extra_yearly',
    isBestValue: true,
  },
  {
    id: 'one_time',
    nameKey: 'landing_pricing_plan_code_name',
    taglineKey: 'landing_pricing_plan_code_tagline',
    priceParam: 'oneTimePrice',
    regularPriceParam: null,
    periodKey: 'landing_pricing_period_once',
    noteKey: null,
    featureKeys: ['landing_pricing_feature_download', 'landing_pricing_feature_ai_month', 'landing_pricing_feature_self_host'],
    domainKey: null,
    isBestValue: false,
  },
] as const;

export {
  formatUsd,
  getPriceLabels,
  PLANS,
};
