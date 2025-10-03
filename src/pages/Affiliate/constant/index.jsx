import { Box, Typography } from '@mui/material';

const imgPath = '/assets/images/stock-images/';
const svgPath = '/assets/images/svg-images/';

const getAffiliatePageTextContent = (affiliateDetails = null) => {
  console.log('🚀 ~ getAffiliatePageTextContent ~ affiliateDetails:', affiliateDetails);
  return {
    affiliateBannerContent: {
      bgImgSrc: `${imgPath}landing-betski-banner-bg-img-01.webp`,
      statisticsData: [
        { statisticsText: '21.6M', statisticsLabelText: 'Worldwide Customers' },
        { statisticsText: '32', statisticsLabelText: 'Payment Methods' },
        { statisticsText: '16', statisticsLabelText: 'Languages Supported' },
      ],
    },
    affiliateStatisticsContent: [
      {
        labelText: 'Lifetime Signups',
        text: affiliateDetails?.totalReferalUserSignup ? `${affiliateDetails.totalReferalUserSignup} users` : '0 users',
        icon: '',
      },
      {
        labelText: 'Total wagered',
        text: affiliateDetails?.totalWagerAmount ? `$${affiliateDetails.totalWagerAmount.toFixed(2)}` : '$0.00',
        icon: '',
      },
      {
        labelText: 'Referral Earnings',
        text: affiliateDetails?.totalReferralEarning ? `$${affiliateDetails.totalReferralEarning.toFixed(2)}` : '$0.00',
        icon: '',
      },
    ],
    affiliateStepsContent: {
      titleText: 'How to get Started',
      paraText: (
        <Box className="list-text-wrap">
          <Box className="list-text-box">
            <Typography variant="body1" className="step-text">
              Step 1: Create your campaign
            </Typography>
            <Typography variant="body1" className="para-text">
              Create an affiliate campaign so you can earn commission for all bets placed by your referrals across
              Casino and Sportsbook.
            </Typography>
          </Box>

          <Box className="list-text-box">
            <Typography variant="body1" className="step-text">
              Step 2: Share your campaign
            </Typography>
            <Typography variant="body1" className="para-text">
              Once you&#39;re ready, share your referral link anywhere — email, social media, chat groups, or directly
              with friends.
            </Typography>
          </Box>

          <Box className="list-text-box">
            <Typography variant="body1" className="step-text">
              Step 3: Earn Commission
            </Typography>
            <Typography variant="body1" className="para-text">
              Earn commission each time someone joins and places bets using your referral link. Track your earnings in
              real time.
            </Typography>
          </Box>
        </Box>
      ),
      characterImgSrc: `${imgPath}affiliate-banner-character-img-02.webp`,
      bgImgSrc: `${imgPath}affiliate-banner-bg-img-01.webp`,
      btnText: 'View Campaign',
      bgCircle: 'var(--primaryMain-500)',
    },
    commissionStructureContent: {
      headingText: 'Commission Structure',
      data: [
        {
          id: 'sports',
          titleText: 'Sports',
          descriptionText:
            'Every sports bet generates commission at 3% of the wagered amount. The commission is calculated using this formula:',
          inputText: '(0.03 * Wagered Amount * Commission Rate) / 2',
          btnText: '',
          icon: `${svgPath}sports.svg`,
        },
        {
          id: 'casino',
          titleText: 'Casino',
          descriptionText:
            'Every game on Betski generates commission based on its house edge. The commission is calculated using this formula:',
          inputText: '(Edge * Wagered Amount * Commission Rate) / 2',
          btnText: '',
          icon: `${svgPath}casino.svg`,
        },
      ],
    },
    moreInformationContent: {
      headingText: 'More Information',
      data: [
        {
          id: 'partners',
          titleText: 'Become a Partner',
          descriptionText:
            "If you're a KOL, or have an exceptional online presence, reach out to us for personalized deals. Contact our affiliate team.",
          inputText: '',
          btnText: 'Contact Us',
          icon: `${svgPath}partners.svg`,
        },
        {
          id: 'promotional',
          titleText: 'Promotional Materials',
          descriptionText:
            'Our team have compiled promotional materials that you can use to engage with your audience.',
          inputText: '',
          btnText: 'Get Materials',
          icon: `${svgPath}promotional.svg`,
        },
      ],
    },
    faqTextContent: {
      headingText: 'FAQ',
      faqAccordionData: [
        { id: 'panel1', title: 'What is the Betski Affiliate Program?', content: 'Content for Accordion 1' },
        { id: 'panel2', title: 'Who can join the Betski Affiliate Program?', content: 'Content for Accordion 2' },
        { id: 'panel3', title: 'How do I join the Betski Affiliate Program?', content: 'Content for Accordion 3' },
        {
          id: 'panel4',
          title: 'What are the benefits of joining the Betski Affiliate Program?',
          content: 'Content for Accordion 4',
        },
      ],
    },
    affiliateEarningsClaimedContent: [
      {
        labelText: 'Total Claimed',
        text: '0.00 USD', // This field is not provided in the API response
        icon: `${imgPath}earnings-claimed-wallet-img.webp`,
        btnText: '',
      },
      {
        labelText: 'Claimable Earnings',
        text: affiliateDetails?.data?.totalReferralEarning
          ? `${affiliateDetails.data.totalReferralEarning.toFixed(2)} USD`
          : '0.00 USD',
        icon: `${imgPath}earnings-claimed-money-img.webp`,
        btnText: 'Claim',
      },
    ],
  };
};
const affiliatePageTextContent = getAffiliatePageTextContent();

export { getAffiliatePageTextContent };
export default affiliatePageTextContent;
