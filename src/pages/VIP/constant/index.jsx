import UserRankingCard from '../components/VIPRanking/UserRankingCard';
import CircleCheckIcon from '../../../assets/icons/Circle-Check';
import DepositIcon from '../../../assets/icons/Deposit';
import WagerIcon from '../../../assets/icons/Wager';
import TrophyIcon from '../../../assets/icons/Trophy';

const imgPath = '/assets/images/stock-images/';

const vipPageTextContent = {
  vipBannerContent: {
    titleText: 'The unrivalled VIP experience',
    paraText:
      'Our VIP program is crafted to cater to every kind of player, focusing on maximizing your rewards and delivering exceptional value with cumulative bonuses on every wager you place',
    btnText: 'Sign Up',
    characterImgSrc: `${imgPath}vip-banner-character-img-01.webp`,
    bgImgSrc: `${imgPath}vip-banner-bg-img-01.webp`,

    customContent: <UserRankingCard />,
  },

  vipStepsContent: [
    {
      labelText: 'Step 01',
      text: 'Deposit',
      icon: <DepositIcon />,
    },
    {
      labelText: 'Step 02',
      text: 'Wager',
      icon: <WagerIcon />,
    },
    {
      labelText: 'Step 03',
      text: 'Rewards',
      icon: <TrophyIcon />,
    },
  ],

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

  vipPerksTableContent: {
    headingText: 'VIP Perks',
    columns: [
      { id: 'vip-rank', label: 'VIP Rank', align: 'left' },
      { id: 'bronze', label: 'Bronze', align: 'center' },
      { id: 'silver', label: 'Silver', align: 'center' },
      { id: 'gold', label: 'Gold', align: 'center' },
      { id: 'platinum', label: 'Platinum', align: 'center' },
      { id: 'diamond', label: 'Diamond+', align: 'center' },
    ],
    rows: [
      {
        'vip-rank': 'Instant Rakeback',
        bronze: <CircleCheckIcon />,
        silver: <CircleCheckIcon />,
        gold: <CircleCheckIcon />,
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Weekly Bonus',
        bronze: <CircleCheckIcon />,
        silver: <CircleCheckIcon />,
        gold: <CircleCheckIcon />,
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Monthly Bonus',
        bronze: <CircleCheckIcon />,
        silver: <CircleCheckIcon />,
        gold: <CircleCheckIcon />,
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Rank Up Bonus',
        bronze: <CircleCheckIcon />,
        silver: <CircleCheckIcon />,
        gold: <CircleCheckIcon />,
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'VIP Host',
        bronze: '',
        silver: '',
        gold: <CircleCheckIcon />,
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Daily Bonus',
        bronze: '',
        silver: '',
        gold: <CircleCheckIcon />,
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Birthday Bonus',
        bronze: '',
        silver: '',
        gold: '',
        platinum: <CircleCheckIcon />,
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Personalized Benefits',
        bronze: '',
        silver: '',
        gold: '',
        platinum: '',
        diamond: <CircleCheckIcon />,
      },
      {
        'vip-rank': 'Milestone Rewards',
        bronze: '',
        silver: '',
        gold: '',
        platinum: '',
        diamond: <CircleCheckIcon />,
      },
    ],
  },

  faqTextContent: {
    headingText: 'FAQ',
    faqAccordionData: [
      { id: 'panel1', title: 'What is Rakeback?', content: 'Content for Accordion 1' },
      { id: 'panel2', title: 'What is a Reload? When can I claim the reload?', content: 'Content for Accordion 2' },
      { id: 'panel3', title: 'What is a VIP Rank up bonus?', content: 'Content for Accordion 3' },
      { id: 'panel4', title: 'Do my bonuses increase as I rank up?', content: 'Content for Accordion 4' },
      { id: 'panel5', title: 'When do I get a VIP Host?', content: 'Content for Accordion 5' },
      { id: 'panel6', title: 'What can my VIP host do for me?', content: 'Content for Accordion 6' },
    ],
  },
};

export default vipPageTextContent;
