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
    headingText: 'Betski VIP Ranking System',
    rankingItem: [
      {
        labelText: 'Bronze',
        amountText: '$10K',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonuses', 'Level-Up Bonuses', 'Rakeback', 'Weekly Bonuses'],
      },
      {
        labelText: 'Silver',
        amountText: '$50K',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonuses', 'Level-Up Bonuses', 'Rakeback', 'Weekly Bonuses', 'Bonus Growth'],
      },
      {
        labelText: 'Gold',
        amountText: '$100K',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonuses', 'Level-Up Bonuses', 'Rakeback', 'Weekly Bonuses', 'Bonus Growth'],
      },
      {
        labelText: 'Platinum I-III',
        amountText: '$250K - $1M',
        paraText: 'Wager amount',
        listItems: [
          'Monthly Bonuses',
          'Level-Up Bonuses',
          'Rakeback',
          'Weekly Bonuses',
          'Bonus Growth',
          'Daily bonuses / Reload',
        ],
      },
    ],
    rankingItems: [
      {
        labelText: 'Freshman Level 1',
        amountText: '$500 USD',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonus', 'Rakeback'],
        firstTimeClaim: true,
        category: 'Freshman',
      },
      {
        labelText: 'Bronze Level 1',
        amountText: '$5K',
        paraText: 'Wager amount',
        listItems: [
          'Rakeback',
          'Daily Bonuses',
          'Weekly Bonuses',
          'Monthly Bonuses',
          'Level up bonuses',
          'Tier Up Bonuses',
        ],
        category: 'Bronze',
      },
      {
        labelText: 'Bronze Level 2',
        amountText: '$10K',
        paraText: 'Wager amount',
        listItems: [
          'Rakeback',
          'Daily Bonuses',
          'Weekly Bonuses',
          'Monthly Bonuses',
          'Level up bonuses',
          'Tier Up Bonuses',
        ],
        category: 'Bronze',
      },
      {
        labelText: 'Bronze Level 3',
        amountText: '$20K',
        paraText: 'Wager amount',
        listItems: [
          'Rakeback',
          'Daily Bonuses',
          'Weekly Bonuses',
          'Monthly Bonuses',
          'Level up bonuses',
          'Tier Up Bonuses',
        ],
        category: 'Bronze',
      },
      {
        labelText: 'Bronze Level 4',
        amountText: '$30K',
        paraText: 'Wager amount',
        listItems: [
          'Rakeback',
          'Daily Bonuses',
          'Weekly Bonuses',
          'Monthly Bonuses',
          'Level up bonuses',
          'Tier Up Bonuses',
        ],
        category: 'Bronze',
      },
      {
        labelText: 'Bronze Level 5',
        amountText: '$40K',
        paraText: 'Wager amount',
        listItems: [
          'Rakeback',
          'Daily Bonuses',
          'Weekly Bonuses',
          'Monthly Bonuses',
          'Level up bonuses',
          'Tier Up Bonuses',
        ],
        category: 'Bronze',
      },
      {
        labelText: 'Silver Level 1',
        amountText: '$50K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Silver',
      },
      {
        labelText: 'Silver Level 2',
        amountText: '$75K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Silver',
      },
      {
        labelText: 'Silver Level 3',
        amountText: '$100K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Silver',
      },
      {
        labelText: 'Silver Level 4',
        amountText: '$125K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Silver',
      },
      {
        labelText: 'Silver Level 5',
        amountText: '$150K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Silver',
      },
      {
        labelText: 'Gold Level 1',
        amountText: '$200K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Gold',
      },
      {
        labelText: 'Gold Level 2',
        amountText: '$300K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Gold',
      },
      {
        labelText: 'Gold Level 3',
        amountText: '$400K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Gold',
      },
      {
        labelText: 'Gold Level 4',
        amountText: '$500K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        category: 'Gold',
      },
      {
        labelText: 'Gold Level 5',
        amountText: '$600K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Birthday Bonus',
        ],
        usersToClaimPrizes: 'First users only',
        category: 'Gold',
      },
      {
        labelText: 'Platinum Level 1',
        amountText: '$700K',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
        ],
        category: 'Platinum',
      },
      {
        labelText: 'Platinum Level 2',
        amountText: '$1.25M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
        ],
        usersToClaimPrizes: 20,
        category: 'Platinum',
      },
      {
        labelText: 'Platinum Level 3',
        amountText: '$2M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
        ],
        usersToClaimPrizes: 10,
        category: 'Platinum',
      },
      {
        labelText: 'Platinum Level 4',
        amountText: '$4M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
        ],
        usersToClaimPrizes: 10,
        category: 'Platinum',
      },
      {
        labelText: 'Platinum Level 5',
        amountText: '$7M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
        ],
        usersToClaimPrizes: 10,
        category: 'Platinum',
      },
      {
        labelText: 'Platinum Level 6',
        amountText: '$10M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
        ],
        usersToClaimPrizes: 10,
        category: 'Platinum',
      },
      {
        labelText: 'Diamond',
        amountText: '$25M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
          'Exclusive milestone reward',
        ],
        usersToClaimPrizes: 10,
        category: 'Diamond',
      },
      {
        labelText: 'Sapphire',
        amountText: '$50M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
          'Exclusive milestone reward',
          'Personalized rewards',
        ],
        usersToClaimPrizes: 10,
        category: 'Sapphire',
      },
      {
        labelText: 'Obsidian',
        amountText: '$100M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
          'Exclusive milestone reward',
          'Personalized rewards',
        ],
        usersToClaimPrizes: 10,
        category: 'Obsidian',
      },
      {
        labelText: 'Betski Ranger',
        amountText: '$250M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
          'Exclusive milestone reward',
          'Personalized rewards',
        ],
        usersToClaimPrizes: 10,
        category: 'Betski Ranger',
      },
      {
        labelText: 'Betski Warrior',
        amountText: '$500M',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
          'Exclusive milestone reward',
          'Personalized rewards',
        ],
        usersToClaimPrizes: 10,
        category: 'Betski Warrior',
      },
      {
        labelText: 'Betski Royal',
        amountText: '$1B',
        paraText: 'Wager amount',
        listItems: [
          'Increased Rakeback',
          'Increased Daily Bonus/Reload',
          'Weekly Bonuses',
          'Increased Monthly Bonuses',
          'Increased Level up bonuses',
          'Increased Tier Up Bonuses',
          'Dedicated VIP HOST',
          'Birthday Bonus',
          'Exclusive milestone reward',
          'Personalized rewards',
        ],
        usersToClaimPrizes: 10,
        category: 'Betski Royal',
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
      {
        id: 'panel1',
        title: 'What is Rakeback?',
        content:
          'This feature allows players to earn back a percentage of the house edge from every bet placed, win or lose. Rakeback starts at Bronze VIP.',
      },
      // { id: 'panel2', title: 'What is a Reload? When can I claim the reload?', content: 'Content for Accordion 2' },
      // { id: 'panel3', title: 'What is a VIP Rank up bonus?', content: 'Content for Accordion 3' },
      // { id: 'panel4', title: 'Do my bonuses increase as I rank up?', content: 'Content for Accordion 4' },
      // { id: 'panel5', title: 'When do I get a VIP Host?', content: 'Content for Accordion 5' },
      // { id: 'panel6', title: 'What can my VIP host do for me?', content: 'Content for Accordion 6' },
      {
        id: 'panel7',
        title: 'What type of rewards and rakeback we offer?',
        content: `Instant Rakeback
        This type of reward occurs instantly after you place a bet and has no expiration date.

Daily Reload
This bonus type is based on your previous day's wagering and is available daily at 12:30 am GMT. This bonus expires exactly 24 hours after it is released.

Daily Bonus
Weekly bonuses are based on your previous week's wagering and released every Thursday at 12:30 am GMT. Weekly bonuses expire exactly 7 days after they are released and cannot be returned.


Weekly Bonus
Weekly bonuses are based on your previous week's wagering and released every Thursday at 12:30 am GMT. Weekly bonuses expire exactly 7 days after they are released and cannot be returned.


Monthly Bonus
Monthly bonuses are based on your previous month's wagering and released on the second Thursday of each month at 12:30 am GMT. Monthly bonuses expire 1 month exactly after they're released and cannot be returned.


Level-Up Bonus
An instant bonus type that you receive when you level up, for example leveling up from Gold 1 to Gold 2. These bonuses do not expire.


Tier-Up Bonus
An instant bonus type that you receive when you tier up, for example tier-ing up from Bronze 5 to Silver 1. These bonuses do not expire.
`,
      },
      {
        id: 'panel8',
        title: 'Do my bonuses increase as I rank up?',
        content: `
    Absolutely — as you climb through the VIP tiers, all your bonus rates and multipliers improve.
    That includes enhanced rakeback, reload bonuses, lossback offers, and more!!
  `,
      },
      {
        id: 'panel9',
        title: 'When do I get a VIP host?',
        content: `
 Once you reach Gold I, you’ll unlock access to our dedicated VIP Host service. Just reach out to our live support team, and they’ll connect you directly with your assigned host to elevate your experience.
  `,
      },
      {
        id: 'panel10',
        title: 'What can my VIP host do for me?',
        content: `
    Your VIP Host is here to elevate your gameplay by recognizing your activity with tailored rewards.
    From personalized bonuses and level-up guidance to reviewing your sports betting limits,
    unlocking extra perks, and assisting with any issues on the platform — they’ve got you covered every step of the way.
  `,
      },
    ],
  },
};

export default vipPageTextContent;
