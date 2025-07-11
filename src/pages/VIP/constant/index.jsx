const imgPath = '/assets/images/stock-images/';

const vipPageTextContent = {
  vipBannerContent: {
    titleText: 'The unrivalled VIP experience',
    paraText:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    characterImgSrc: `${imgPath}vip-banner-character-img-01.webp`,
    bgImgSrc: `${imgPath}vip-banner-bg-img-01.webp`,
  },

  vipRankingContent: {
    headingText: 'Stake VIP Ranking System',
    rankingItems: [
      {
        labelText: 'Bronze',
        amountText: '$10K',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonuses', 'Level Up Bonuses', 'Rakeback', 'Weekly Bonuses'],
      },
      {
        labelText: 'Silver',
        amountText: '$50K',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonuses', 'Level Up Bonuses', 'Rakeback', 'Weekly Bonuses', 'Bonus Growth'],
      },
      {
        labelText: 'Gold',
        amountText: '$100K',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonuses', 'Level Up Bonuses', 'Rakeback', 'Weekly Bonuses', 'Bonus Growth'],
      },
      {
        labelText: 'Platinum I-III',
        amountText: '$250K - $1M',
        paraText: 'Wager amount',
        listItems: [
          'Monthly Bonuses',
          'Level Up Bonuses',
          'Rakeback',
          'Weekly Bonuses',
          'Bonus Growth',
          'Daily bonuses / Reload',
        ],
      },
    ],
  },
};

export default vipPageTextContent;
