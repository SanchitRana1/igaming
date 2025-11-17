import { Box, Typography } from '@mui/material';
import { translateLanguage } from '../../../translation';

const imgPath = '/assets/images/stock-images/';
const svgPath = '/assets/images/svg-images/';

const getAffiliatePageTextContent = (affiliateDetails = null, earnings = null) => {
  const t = translateLanguage;
  return {
    affiliateBannerContent: {
      bgImgSrc: `${imgPath}landing-betski-banner-bg-img-01.webp`,
      statisticsData: [
        { statisticsText: '21.6M', statisticsLabelText: t('worldwideCustomers') },
        { statisticsText: '32', statisticsLabelText: t('paymentMethods') },
        { statisticsText: '16', statisticsLabelText: t('languagesSupported') },
      ],
    },
    affiliateStatisticsContent: [
      {
        labelText: t('lifetimeSignups'),
        text: affiliateDetails?.totalReferalUserSignup
          ? `${affiliateDetails.totalReferalUserSignup} ${t('users')}`
          : `0 ${t('users')}`,
        icon: '',
      },
      {
        labelText: t('totalWageredAffiliate'),
        text: affiliateDetails?.totalWagerAmount ? `$${affiliateDetails.totalWagerAmount.toFixed(2)}` : '$0.00',
        icon: '',
      },
      {
        labelText: t('referralEarnings'),
        text: affiliateDetails?.totalReferralEarning ? `$${affiliateDetails.totalReferralEarning.toFixed(2)}` : '$0.00',
        icon: '',
      },
    ],
    affiliateStepsContent: {
      titleText: t('howToGetStarted'),
      paraText: (
        <Box className="list-text-wrap">
          <Box className="list-text-box">
            <Typography variant="body1" className="step-text">
              {t('step1CreateCampaign')}
            </Typography>
            <Typography variant="body1" className="para-text">
              {t('step1Description')}
            </Typography>
          </Box>

          <Box className="list-text-box">
            <Typography variant="body1" className="step-text">
              {t('step2ShareCampaign')}
            </Typography>
            <Typography variant="body1" className="para-text">
              {t('step2Description')}
            </Typography>
          </Box>

          <Box className="list-text-box">
            <Typography variant="body1" className="step-text">
              {t('step3EarnCommission')}
            </Typography>
            <Typography variant="body1" className="para-text">
              {t('step3Description')}
            </Typography>
          </Box>
        </Box>
      ),
      characterImgSrc: `${imgPath}affiliate-banner-character-img-02.webp`,
      bgImgSrc: `${imgPath}affiliate-banner-bg-img-01.webp`,
      btnText: t('viewCampaign'),
      bgCircle: 'var(--primaryMain-500)',
    },
    commissionStructureContent: {
      headingText: t('commissionStructure'),
      data: [
        {
          id: 'sports',
          titleText: t('sportsAffiliate'),
          descriptionText: t('sportsCommissionDescription'),
          inputText: t('sportsCommissionFormula'),
          btnText: '',
          icon: `${svgPath}sports.svg`,
        },
        {
          id: 'casino',
          titleText: t('casinoAffiliate'),
          descriptionText: t('casinoCommissionDescription'),
          inputText: t('casinoCommissionFormula'),
          btnText: '',
          icon: `${svgPath}casino.svg`,
        },
      ],
    },
    moreInformationContent: {
      headingText: t('moreInformation'),
      data: [
        {
          id: 'partners',
          titleText: t('becomePartner'),
          descriptionText: t('becomePartnerDescription'),
          inputText: '',
          btnText: t('contactUs'),
          icon: `${svgPath}partners.svg`,
        },
        {
          id: 'promotional',
          titleText: t('promotionalMaterials'),
          descriptionText: t('promotionalMaterialsDescription'),
          inputText: '',
          btnText: t('getMaterials'),
          icon: `${svgPath}promotional.svg`,
        },
      ],
    },
    faqTextContent: {
      headingText: t('faqAffiliate'),
      faqAccordionData: [
        {
          id: 'panel1',
          title: t('whatIsBetskiAffiliateProgram'),
          content: t('whatIsBetskiAffiliateProgramDescription'),
        },
        {
          id: 'panel2',
          title: t('whoCanJoinProgram'),
          content: t('whoCanJoinProgramDescription'),
        },

        {
          id: 'panel3',
          title: t('howToJoinProgram'),
          content: t('howToJoinProgramDescription'),
        },
        {
          id: 'panel4',
          title: t('whatAreBenefits'),
          content: t('whatAreBenefitsDescription'),
        },
      ],
    },
    affiliateEarningsClaimedContent: [
      {
        labelText: t('totalClaimed'),
        text:
          earnings?.totalClaimedEarning !== undefined ? `${earnings.totalClaimedEarning.toFixed(2)} USD` : '0.00 USD',
        icon: `${imgPath}earnings-claimed-wallet-img.webp`,
        btnText: '',
      },
      {
        labelText: t('claimableEarnings'),
        text:
          earnings?.totalClaimableEarning !== undefined
            ? `${earnings.totalClaimableEarning.toFixed(2)} USD`
            : '0.00 USD',
        icon: `${imgPath}earnings-claimed-money-img.webp`,
        btnText: t('claimAffiliate'),
        btnDisabled: !(earnings?.totalClaimableEarning && Number(earnings.totalClaimableEarning) > 0),
      },
    ],
  };
};
const affiliatePageTextContent = getAffiliatePageTextContent();

export { getAffiliatePageTextContent };
export default affiliatePageTextContent;
