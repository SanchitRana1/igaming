/* eslint-disable no-restricted-syntax */
/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import Decimal from 'decimal.js-light';

const extractPrefix = (str) => {
  // Find the position where the numeric part starts
  const match = str.match(/\d+/);
  return match ? str.slice(0, match.index) : str;
};

const formatValue = (value, from = null) => {
  if (Number.isNaN(value) && !from) {
    return 'Invite Only';
  }
  if (value >= 1000 && value < 1000000) {
    return `$${new Decimal(value).dividedBy(1000).toFixed(2)}k`;
  }
  if (value >= 1000000) {
    return `$${new Decimal(value).dividedBy(1000000).toFixed(2)}M`;
  }
  return `$${value}`;
};

const formatLimit = (startValue, endValue) => {
  if (startValue === endValue || Number.isNaN(startValue)) {
    return formatValue(startValue);
  }
  return `${formatValue(startValue)}-${formatValue(endValue)}`;
};

const transformTierArray = (array) => {
  const grouped = array.reduce((acc, item) => {
    const baseName = extractPrefix(item.tierName.en);

    if (!acc[baseName]) {
      acc[baseName] = [];
    }

    acc[baseName].push(item);

    return acc;
  }, {});

  return Object.keys(grouped).map((key, index) => {
    const types = grouped[key];
    const startValue = Math.min(...types.map((item) => item.tierValue));
    const endValue = Math.max(...types.map((item) => item.tierValue));
    const limit = formatLimit(startValue, endValue);
    const tierImg = types[0]?.tierImage;

    return {
      name: key,
      startValue: index === 0 ? 0 : startValue,
      endValue,
      limit,
      types,
      tierImg,
    };
  });
};

function getNextTier(currentTier, tiers) {
  const currentTierValue = Number(currentTier?.rewardPoints);
  const currentTierName = currentTier?.tierCategory?.tierName?.en;
  for (let tier of tiers) {
    if (currentTierName !== tier?.tierName?.en && currentTierValue < Number(tier.tierValue)) {
      const percentageCompletion = new Decimal(new Decimal(Number(currentTierValue)).times(100)).dividedBy(
        Number(tier?.tierValue)
      );
      const wagerDiff = new Decimal(Number(tier?.tierValue)).minus(currentTierValue);
      return {
        tier,
        wagerDiff: wagerDiff > 1 ? formatValue(wagerDiff) : 1,
        percentageCompletion,
      };
    }
  }
  return null;
}

export { transformTierArray, getNextTier, formatValue };
