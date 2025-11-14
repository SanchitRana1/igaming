import { Box, Typography } from '@mui/material';
import { translateLanguage } from '../../../translation';
import UserRankingCard from '../components/VIPRanking/UserRankingCard';
import CircleCheckIcon from '../../../assets/icons/Circle-Check';
import DepositIcon from '../../../assets/icons/Deposit';
import WagerIcon from '../../../assets/icons/Wager';
import TrophyIcon from '../../../assets/icons/Trophy';

const imgPath = '/assets/images/stock-images/';

const getVipPageTextContent = () => {
  const t = translateLanguage;

  return {
    imgPath: '/assets/images/stock-images/',
    vipBannerContent: {
      titleText: t('theUnrivalledVipExperience'),
      paraText: t('vipProgramDescription'),
      btnText: t('signUp'),
      characterImgSrc: `${imgPath}vip-banner-character-img-01.webp`,
      bgImgSrc: `${imgPath}vip-banner-bg-img-01.webp`,

      customContent: <UserRankingCard />,
    },

    welcomeBannerContent: {
      titleText: t('theUnrivalledVipExperience'),
      // paraText: t('vipProgramDescription'),
      btnText: t('signUp'),
      characterImgSrc: `${imgPath}vip-banner-character-img-01.webp`,
      bgImgSrc: `${imgPath}vip-banner-bg-img-01.webp`,

      customContent: <UserRankingCard />,
    },

    vipStepsContent: [
      {
        labelText: t('step01'),
        text: t('deposit'),
        icon: <DepositIcon />,
      },
      {
        labelText: t('step02'),
        text: t('wager'),
        icon: <WagerIcon />,
      },
      {
        labelText: t('step03'),
        text: t('rewards'),
        icon: <TrophyIcon />,
      },
    ],

    vipRankingContent: {
      headingText: t('betskiVipRankingSystem'),
      rankingItem: [
        {
          labelText: t('bronze'),
          amountText: '$10K',
          paraText: t('wagerAmount'),
          listItems: [t('monthlyBonuses'), t('levelUpBonuses'), t('rakeback'), t('weeklyBonuses')],
        },
        {
          labelText: t('silver'),
          amountText: '$50K',
          paraText: t('wagerAmount'),
          listItems: [t('monthlyBonuses'), t('levelUpBonuses'), t('rakeback'), t('weeklyBonuses'), t('bonusGrowth')],
        },
        {
          labelText: t('gold'),
          amountText: '$100K',
          paraText: t('wagerAmount'),
          listItems: [t('monthlyBonuses'), t('levelUpBonuses'), t('rakeback'), t('weeklyBonuses'), t('bonusGrowth')],
        },
        {
          labelText: t('platinumIPlatinumIII'),
          amountText: '$250K - $1M',
          paraText: t('wagerAmount'),
          listItems: [
            t('monthlyBonuses'),
            t('levelUpBonuses'),
            t('rakeback'),
            t('weeklyBonuses'),
            t('bonusGrowth'),
            t('dailyBonusesReload'),
          ],
        },
      ],
      rankingItems: [
        {
          level: 1,
          labelText: t('freshman'),
          amountText: '$500 USD',
          paraText: t('wagerAmount'),
          listItems: [t('monthlyBonus'), t('rakeback')],
          firstTimeClaim: true,
          category: 'Freshman',
        },
        {
          labelText: t('bronzeI'),
          amountText: '$5K',
          paraText: t('wagerAmount'),
          listItems: [
            t('rakeback'),
            t('dailyBonuses'),
            t('weeklyBonuses'),
            t('monthlyBonuses'),
            t('levelUpBonusesText'),
            t('tierUpBonuses'),
          ],
          level: 1,
          category: 'Bronze',
        },
        {
          labelText: t('bronzeII'),
          amountText: '$10K',
          paraText: t('wagerAmount'),
          listItems: [
            t('rakeback'),
            t('dailyBonuses'),
            t('weeklyBonuses'),
            t('monthlyBonuses'),
            t('levelUpBonusesText'),
            t('tierUpBonuses'),
          ],
          level: 2,
          category: 'Bronze',
        },
        {
          labelText: t('bronzeIII'),
          amountText: '$20K',
          paraText: t('wagerAmount'),
          listItems: [
            t('rakeback'),
            t('dailyBonuses'),
            t('weeklyBonuses'),
            t('monthlyBonuses'),
            t('levelUpBonusesText'),
            t('tierUpBonuses'),
          ],
          level: 3,
          category: 'Bronze',
        },
        {
          labelText: t('bronzeIV'),
          amountText: '$30K',
          paraText: t('wagerAmount'),
          listItems: [
            t('rakeback'),
            t('dailyBonuses'),
            t('weeklyBonuses'),
            t('monthlyBonuses'),
            t('levelUpBonusesText'),
            t('tierUpBonuses'),
          ],
          level: 4,
          category: 'Bronze',
        },
        {
          labelText: t('bronzeV'),
          amountText: '$40K',
          paraText: t('wagerAmount'),
          listItems: [
            t('rakeback'),
            t('dailyBonuses'),
            t('weeklyBonuses'),
            t('monthlyBonuses'),
            t('levelUpBonusesText'),
            t('tierUpBonuses'),
          ],
          level: 5,
          category: 'Bronze',
        },
        {
          labelText: t('silverI'),
          amountText: '$50K',
          paraText: t('wagerAmount'),
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          level: 1,
          category: 'Silver',
        },
        {
          labelText: t('silverII'),
          amountText: '$75K',
          paraText: t('wagerAmount'),
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          level: 2,
          category: 'Silver',
        },
        {
          labelText: t('silverIII'),
          amountText: '$100K',
          paraText: t('wagerAmount'),
          level: 3,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          category: 'Silver',
        },
        {
          labelText: t('silverIV'),
          amountText: '$125K',
          paraText: t('wagerAmount'),
          level: 4,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          category: 'Silver',
        },
        {
          labelText: t('silverV'),
          amountText: '$150K',
          paraText: t('wagerAmount'),
          level: 5,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          category: 'Silver',
        },
        {
          labelText: t('goldI'),
          amountText: '$200K',
          paraText: t('wagerAmount'),
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          level: 1,
          category: 'Gold',
        },
        {
          labelText: t('goldII'),
          amountText: '$300K',
          paraText: t('wagerAmount'),
          level: 2,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          category: 'Gold',
        },
        {
          labelText: t('goldIII'),
          amountText: '$400K',
          paraText: t('wagerAmount'),
          level: 3,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          category: 'Gold',
        },
        {
          labelText: t('goldIV'),
          amountText: '$500K',
          paraText: t('wagerAmount'),
          level: 4,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          category: 'Gold',
        },
        {
          labelText: t('goldV'),
          amountText: '$600K',
          paraText: t('wagerAmount'),
          level: 5,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('birthdayBonus'),
          ],
          usersToClaimPrizes: t('firstUsersOnly'),
          category: 'Gold',
        },
        {
          labelText: t('platinumI'),
          amountText: '$700K',
          paraText: t('wagerAmount'),
          level: 1,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
          ],
          category: 'Platinum',
        },
        {
          labelText: t('platinumII'),
          amountText: '$1.25M',
          paraText: t('wagerAmount'),
          level: 2,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
          ],
          usersToClaimPrizes: 20,
          category: 'Platinum',
        },
        {
          labelText: t('platinumIII'),
          amountText: '$2M',
          paraText: t('wagerAmount'),
          level: 3,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
          ],
          usersToClaimPrizes: 10,
          category: 'Platinum',
        },
        {
          labelText: t('platinumIV'),
          amountText: '$4M',
          paraText: t('wagerAmount'),
          level: 4,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
          ],
          usersToClaimPrizes: 10,
          category: 'Platinum',
        },
        {
          labelText: t('platinumV'),
          amountText: '$7M',
          paraText: t('wagerAmount'),
          level: 5,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
          ],
          usersToClaimPrizes: 10,
          category: 'Platinum',
        },
        {
          labelText: t('platinumVI'),
          amountText: '$10M',
          paraText: t('wagerAmount'),
          level: 6,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
          ],
          usersToClaimPrizes: 10,
          category: 'Platinum',
        },
        {
          labelText: t('diamond'),
          amountText: '$25M',
          paraText: t('wagerAmount'),
          level: 1,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
            t('exclusiveMilestoneReward'),
          ],
          usersToClaimPrizes: 10,
          category: 'Diamond',
          single: true,
        },
        {
          labelText: t('sapphire'),
          amountText: '$50M',
          paraText: t('wagerAmount'),
          level: 1,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
            t('exclusiveMilestoneReward'),
            t('personalizedRewards'),
          ],
          usersToClaimPrizes: 10,
          category: 'Sapphire',
          single: true,
        },
        {
          labelText: t('obsidian'),
          amountText: '$100M',
          paraText: t('wagerAmount'),
          level: 1,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
            t('exclusiveMilestoneReward'),
            t('personalizedRewards'),
          ],
          usersToClaimPrizes: 10,
          category: 'Obsidian',
          single: true,
        },
        {
          labelText: t('betskiRanger'),
          amountText: '$250M',
          paraText: t('wagerAmount'),
          level: 1,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
            t('exclusiveMilestoneReward'),
            t('personalizedRewards'),
          ],
          usersToClaimPrizes: 10,
          category: 'Betski Ranger',
          single: true,
        },
        {
          labelText: t('betskiWarrior'),
          amountText: '$500M',
          level: 1,
          paraText: t('wagerAmount'),
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
            t('exclusiveMilestoneReward'),
            t('personalizedRewards'),
          ],
          usersToClaimPrizes: 10,
          category: 'Betski Warrior',
          single: true,
        },
        {
          labelText: t('betskiRoyal'),
          amountText: '$1B',
          paraText: t('wagerAmount'),
          level: 1,
          listItems: [
            t('increasedRakeback'),
            t('increasedDailyBonusReload'),
            t('weeklyBonuses'),
            t('increasedMonthlyBonuses'),
            t('increasedLevelUpBonuses'),
            t('increasedTierUpBonuses'),
            t('dedicatedVipHost'),
            t('birthdayBonus'),
            t('exclusiveMilestoneReward'),
            t('personalizedRewards'),
          ],
          usersToClaimPrizes: 10,
          category: 'Betski Royal',
          single: true,
        },
      ],
    },

    vipPerksTableContent: {
      headingText: t('vipPerks'),
      columns: [
        { id: 'vip-rank', label: t('vipRank'), align: 'left' },
        { id: 'bronze', label: t('bronze'), align: 'center' },
        { id: 'silver', label: t('silver'), align: 'center' },
        { id: 'gold', label: t('gold'), align: 'center' },
        { id: 'platinum', label: t('platinum'), align: 'center' },
        { id: 'diamond', label: t('diamond'), align: 'center' },
      ],
      rows: [
        {
          'vip-rank': t('instantRakeback'),
          bronze: <CircleCheckIcon key="instant-rakeback-bronze" />,
          silver: <CircleCheckIcon key="instant-rakeback-silver" />,
          gold: <CircleCheckIcon key="instant-rakeback-gold" />,
          platinum: <CircleCheckIcon key="instant-rakeback-platinum" />,
          diamond: <CircleCheckIcon key="instant-rakeback-diamond" />,
        },
        {
          'vip-rank': t('weeklyBonus'),
          bronze: <CircleCheckIcon key="weekly-bonus-bronze" />,
          silver: <CircleCheckIcon key="weekly-bonus-silver" />,
          gold: <CircleCheckIcon key="weekly-bonus-gold" />,
          platinum: <CircleCheckIcon key="weekly-bonus-platinum" />,
          diamond: <CircleCheckIcon key="weekly-bonus-diamond" />,
        },
        {
          'vip-rank': t('monthlyBonus'),
          bronze: <CircleCheckIcon key="monthly-bonus-bronze" />,
          silver: <CircleCheckIcon key="monthly-bonus-silver" />,
          gold: <CircleCheckIcon key="monthly-bonus-gold" />,
          platinum: <CircleCheckIcon key="monthly-bonus-platinum" />,
          diamond: <CircleCheckIcon key="monthly-bonus-diamond" />,
        },
        {
          'vip-rank': t('levelUpBonus'),
          bronze: <CircleCheckIcon key="rank-up-bonus-bronze" />,
          silver: <CircleCheckIcon key="rank-up-bonus-silver" />,
          gold: <CircleCheckIcon key="rank-up-bonus-gold" />,
          platinum: <CircleCheckIcon key="rank-up-bonus-platinum" />,
          diamond: <CircleCheckIcon key="rank-up-bonus-diamond" />,
        },
        {
          'vip-rank': t('vipHost'),
          bronze: '',
          silver: '',
          gold: <CircleCheckIcon key="vip-host-gold" />,
          platinum: <CircleCheckIcon key="vip-host-platinum" />,
          diamond: <CircleCheckIcon key="vip-host-diamond" />,
        },
        {
          'vip-rank': t('dailyBonus'),
          bronze: '',
          silver: '',
          gold: <CircleCheckIcon key="daily-bonus-gold" />,
          platinum: <CircleCheckIcon key="daily-bonus-platinum" />,
          diamond: <CircleCheckIcon key="daily-bonus-diamond" />,
        },
        {
          'vip-rank': t('birthdayBonus'),
          bronze: '',
          silver: '',
          gold: '',
          platinum: <CircleCheckIcon key="birthday-bonus-platinum" />,
          diamond: <CircleCheckIcon key="birthday-bonus-diamond" />,
        },
        {
          'vip-rank': t('personalizedBenefits'),
          bronze: '',
          silver: '',
          gold: '',
          platinum: '',
          diamond: <CircleCheckIcon key="personalized-benefits-diamond" />,
        },
        {
          'vip-rank': t('milestoneRewards'),
          bronze: '',
          silver: '',
          gold: '',
          platinum: '',
          diamond: <CircleCheckIcon key="milestone-rewards-diamond" />,
        },
      ],
      perkGroups: {
        [t('highRakeback')]: [t('rakeback'), t('increasedRakeback')],
        [t('monthlyBonus')]: [t('monthlyBonus'), t('monthlyBonuses'), t('increasedMonthlyBonuses')],
        [t('weeklyBonus')]: [t('weeklyBonus'), t('weeklyBonuses')],
        [t('dailyBonus')]: [t('dailyBonus'), t('dailyBonuses'), t('increasedDailyBonusReload')],
        [t('levelUpBonus')]: [
          t('levelUpBonus'),
          t('levelUpBonuses'),
          t('increasedLevelUpBonuses'),
          t('levelUpBonusesText'),
        ],
        [t('tierUpBonus')]: [t('tierUpBonus'), t('tierUpBonuses'), t('increasedTierUpBonuses')],
        [t('birthdayBonus')]: [t('birthdayBonus')],
        [t('vipHost')]: [t('vipHost'), t('dedicatedVipHost')],
        [t('milestoneRewards')]: [t('exclusiveMilestoneReward'), t('milestoneRewards')],
        [t('personalizedRewards')]: [t('personalizedRewards'), t('personalizedBenefits')],
      },
      baseCategories: [t('bronze'), t('silver'), t('gold'), t('platinum'), t('diamond')],
      sapphirePlusCategories: [t('sapphire'), t('obsidian'), t('betskiRanger'), t('betskiWarrior'), t('betskiRoyal')],
    },

    faqTextContent: {
      headingText: t('faq'),
      faqAccordionData: [
        {
          id: 'panel1',
          title: t('whatIsRakeback'),
          content: t('rakebackDescription'),
        },
        {
          id: 'panel7',
          title: t('whatTypeOfRewardsRakeback'),
          content: (
            <>
              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('instantRakeback')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('instantRakebackDescription')}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('dailyReload')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('dailyReloadDescription')}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('dailyBonus')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('dailyBonusDescription')}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('weeklyBonuses')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('weeklyBonusDescription')}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('monthlyBonus')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('monthlyBonusDescription')}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('levelUpBonuses')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('levelUpBonusDescription')}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="heading-text">
                  {t('increasedTierUpBonuses')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  {t('tierUpBonusDescription')}
                </Typography>
              </Box>
            </>
          ),
        },
        {
          id: 'panel8',
          title: t('doBonusesIncreaseRankUp'),
          content: t('bonusesIncreaseDescription'),
        },
        {
          id: 'panel9',
          title: t('whenDoIGetVipHost'),
          content: t('vipHostAccessDescription'),
        },
        {
          id: 'panel10',
          title: t('whatCanMyVipHostDoForMe'),
          content: t('vipHostServicesDescription'),
        },
      ],
    },
  };
};

export default getVipPageTextContent;
