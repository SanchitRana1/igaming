import { Box, Typography } from '@mui/material';
import UserRankingCard from '../components/VIPRanking/UserRankingCard';
import CircleCheckIcon from '../../../assets/icons/Circle-Check';
import DepositIcon from '../../../assets/icons/Deposit';
import WagerIcon from '../../../assets/icons/Wager';
import TrophyIcon from '../../../assets/icons/Trophy';
import UserPlusIcon from '../../../assets/icons/User-Plus';
import StarGiftBoxIcon from '../../../assets/icons/Star-Gift-Box';
import CrownIcon from '../../../assets/icons/Crown';
import EventIcon from '../../../assets/icons/Event';
import WithdrawIcon from '../../../assets/icons/Withdraw';
import StarCheckIcon from '../../../assets/icons/Star-Check';
import SurpriseGiftBoxIcon from '../../../assets/icons/Surprise-Gift-Box';
import LifetimeHeartIcon from '../../../assets/icons/Lifetime-Heart';

const imgPath = '/assets/images/stock-images/';

const vipPageTextContent = {
  imgPath: '/assets/images/stock-images/',
  vipBannerContent: {
    titleText: 'The unrivalled VIP experience',
    paraText:
      'Our VIP program is crafted to cater to every kind of player, focusing on maximizing your rewards and delivering exceptional value with cumulative bonuses on every wager you place',
    btnText: 'Sign Up',
    characterImgSrc: `${imgPath}vip-banner-character-img-01.webp`,
    bgImgSrc: `${imgPath}vip-banner-bg-img-01.webp`,

    customContent: <UserRankingCard />,
  },

  welcomeBannerContent: {
    titleText: 'The unrivalled VIP experience',
    paraText:
      'Our VIP program is crafted to cater to every kind of player, focusing on maximizing your rewards and delivering exceptional value with cumulative bonuses on every wager you place',
    btnText: 'Sign Up',
    characterImgSrc: `${imgPath}vip-banner-character-img-01.webp`,
    bgImgSrc: `${imgPath}vip-banner-bg-img-01.webp`,

    customContent: <UserRankingCard />,
  },

  realLifePrizesBannerContent: {
    headingText: 'Real Life Prizes',
    titleText: 'Real Life Prizes',
    paraText:
      'Unlock ultra-luxury rewards through the VIP journey. The more you play, the closer you get to your dream lifestyle.',
    characterImgSrc: `${imgPath}real-life-prizes-banner-character-img-01.webp`,
    bgImgSrc: `${imgPath}real-life-prizes-banner-bg-img-01.webp`,
  },

  vipMillionDollarClubBannerContent: {
    headingText: 'Betski Millionaire Club',
    titleText: 'Betski Millionaire Club',
    paraText: (
      <Box className="list-text-box">
        <Typography variant="body1" className="list-item">
          <UserPlusIcon />
          Invitation Only access
        </Typography>
        <Typography variant="body1" className="list-item">
          <StarGiftBoxIcon />
          Tailored Bonus Packages crafted just for you
        </Typography>
        <Typography variant="body1" className="list-item">
          <CrownIcon />
          Private VIP Host – available 24/7
        </Typography>
        <Typography variant="body1" className="list-item">
          <EventIcon />
          Invites to Ultra-Luxury Events & Getaways
        </Typography>
        <Typography variant="body1" className="list-item">
          <WithdrawIcon />
          Higher Withdrawal Limits & Instant Payouts
        </Typography>
        <Typography variant="body1" className="list-item">
          <StarCheckIcon />
          Early Access to New Features & Games
        </Typography>
        <Typography variant="body1" className="list-item">
          <SurpriseGiftBoxIcon />
          Surprise Gifts & Custom Rewards
        </Typography>
        <Typography variant="body1" className="list-item">
          <LifetimeHeartIcon />
          Lifetime Elite Status – once you’re in, you’re family
        </Typography>
      </Box>
    ),
    characterImgSrc: `${imgPath}vip-million-dollar-club-character-img-01.webp`,
    bgImgSrc: `${imgPath}vip-million-dollar-club-banner-bg-img-01.webp`,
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
        level: 1,
        labelText: 'Freshman',
        amountText: '$500 USD',
        paraText: 'Wager amount',
        listItems: ['Monthly Bonus', 'Rakeback'],
        firstTimeClaim: true,
        category: 'Freshman',
      },
      {
        labelText: 'Bronze I',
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
        level: 1,
        category: 'Bronze',
      },
      {
        labelText: 'Bronze II',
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
        level: 2,
        category: 'Bronze',
      },
      {
        labelText: 'Bronze III',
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
        level: 3,
        category: 'Bronze',
      },
      {
        labelText: 'Bronze IV',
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
        level: 4,
        category: 'Bronze',
      },
      {
        labelText: 'Bronze V',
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
        level: 5,
        category: 'Bronze',
      },
      {
        labelText: 'Silver I',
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
        level: 1,
        category: 'Silver',
      },
      {
        labelText: 'Silver II',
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
        level: 2,
        category: 'Silver',
      },
      {
        labelText: 'Silver III',
        amountText: '$100K',
        paraText: 'Wager amount',
        level: 3,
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
        labelText: 'Silver IV',
        amountText: '$125K',
        paraText: 'Wager amount',
        level: 4,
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
        labelText: 'Silver V',
        amountText: '$150K',
        paraText: 'Wager amount',
        level: 5,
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
        labelText: 'Gold I',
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
        level: 1,
        category: 'Gold',
      },
      {
        labelText: 'Gold II',
        amountText: '$300K',
        paraText: 'Wager amount',
        level: 2,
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
        labelText: 'Gold III',
        amountText: '$400K',
        paraText: 'Wager amount',
        level: 3,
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
        labelText: 'Gold IV',
        amountText: '$500K',
        paraText: 'Wager amount',
        level: 4,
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
        labelText: 'Gold V',
        amountText: '$600K',
        paraText: 'Wager amount',
        level: 5,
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
        labelText: 'Platinum I',
        amountText: '$700K',
        paraText: 'Wager amount',
        level: 1,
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
        labelText: 'Platinum II',
        amountText: '$1.25M',
        paraText: 'Wager amount',
        level: 2,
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
        labelText: 'Platinum III',
        amountText: '$2M',
        paraText: 'Wager amount',
        level: 3,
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
        labelText: 'Platinum IV',
        amountText: '$4M',
        paraText: 'Wager amount',
        level: 4,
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
        labelText: 'Platinum V',
        amountText: '$7M',
        paraText: 'Wager amount',
        level: 5,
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
        labelText: 'Platinum VI',
        amountText: '$10M',
        paraText: 'Wager amount',
        level: 6,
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
        level: 1,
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
        single: true,
      },
      {
        labelText: 'Sapphire',
        amountText: '$50M',
        paraText: 'Wager amount',
        level: 1,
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
        single: true,
      },
      {
        labelText: 'Obsidian',
        amountText: '$100M',
        paraText: 'Wager amount',
        level: 1,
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
        single: true,
      },
      {
        labelText: 'Betski Ranger',
        amountText: '$250M',
        paraText: 'Wager amount',
        level: 1,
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
        single: true,
      },
      {
        labelText: 'Betski Warrior',
        amountText: '$500M',
        level: 1,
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
        single: true,
      },
      {
        labelText: 'Betski Royal',
        amountText: '$1B',
        paraText: 'Wager amount',
        level: 1,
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
        single: true,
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
    perkGroups: {
      'High Rakeback': ['Rakeback', 'Increased Rakeback'],
      'Monthly Bonus': ['Monthly Bonus', 'Monthly Bonuses', 'Increased Monthly Bonuses'],
      'Weekly Bonus': ['Weekly Bonus', 'Weekly Bonuses'],
      'Daily Bonus': ['Daily Bonus', 'Daily Bonuses', 'Increased Daily Bonus/Reload'],
      'Level-Up Bonus': ['Level-Up Bonus', 'Level up bonuses', 'Increased Level up bonuses'],
      'Tier-Up Bonus': ['Tier-Up Bonus', 'Tier Up Bonuses', 'Increased Tier Up Bonuses'],
      'Birthday Bonus': ['Birthday Bonus'],
      'VIP Host': ['VIP Host', 'Dedicated VIP HOST'],
      'Milestone Rewards': ['Exclusive milestone reward', 'Milestone Rewards'],
      'Personalized Rewards': ['Personalized rewards', 'Personalized Benefits'],
    },
    baseCategories: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'],
    sapphirePlusCategories: ['Sapphire', 'Obsidian', 'Betski Ranger', 'Betski Warrior', 'Betski Royal'],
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
      {
        id: 'panel7',
        title: 'What type of rewards and rakeback we offer?',
        content: (
          <>
            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Instant Rakeback
              </Typography>
              <Typography variant="body1" className="para-text">
                This type of reward occurs instantly after you place a bet and has no expiration date.
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Daily Reload
              </Typography>
              <Typography variant="body1" className="para-text">
                This bonus type is based on your previous day&#39;s wagering and is available daily at 12:30 am GMT.
                This bonus expires exactly 24 hours after it is released.
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Daily Bonus
              </Typography>
              <Typography variant="body1" className="para-text">
                Weekly bonuses are based on your previous week&#39;s wagering and released every Thursday at 12:30 am
                GMT. Weekly bonuses expire exactly 7 days after they are released and cannot be returned.
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Weekly Bonus
              </Typography>
              <Typography variant="body1" className="para-text">
                Weekly bonuses are based on your previous week&#39;s wagering and released every Thursday at 12:30 am
                GMT. Weekly bonuses expire exactly 7 days after they are released and cannot be returned.
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Monthly Bonus
              </Typography>
              <Typography variant="body1" className="para-text">
                Monthly bonuses are based on your previous month&#39;s wagering and released on the second Thursday of
                each month at 12:30 am GMT. Monthly bonuses expire 1 month exactly after they&#39;re released and cannot
                be returned.
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Level-Up Bonus
              </Typography>
              <Typography variant="body1" className="para-text">
                An instant bonus type that you receive when you level up, for example leveling up from Gold 1 to Gold 2.
                These bonuses do not expire.
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="heading-text">
                Tier-Up Bonus
              </Typography>
              <Typography variant="body1" className="para-text">
                An instant bonus type that you receive when you tier up, for example tier-ing up from Bronze 5 to Silver
                1. These bonuses do not expire.
              </Typography>
            </Box>
          </>
        ),
      },
      {
        id: 'panel8',
        title: 'Do my bonuses increase as I rank up?',
        content: `Absolutely — as you climb through the VIP tiers, all your bonus rates and multipliers improve. That includes enhanced rakeback, reload bonuses, lossback offers, and more!!`,
      },
      {
        id: 'panel9',
        title: 'When do I get a VIP host?',
        content: `Once you reach Gold I, you’ll unlock access to our dedicated VIP Host service. Just reach out to our live support team, and they’ll connect you directly with your assigned host to elevate your experience.`,
      },
      {
        id: 'panel10',
        title: 'What can my VIP host do for me?',
        content: `Your VIP Host is here to elevate your gameplay by recognizing your activity with tailored rewards. From personalized bonuses and level-up guidance to reviewing your sports betting limits, unlocking extra perks, and assisting with any issues on the platform they’ve got you covered every step of the way.`,
      },
    ],
  },
};

export default vipPageTextContent;
