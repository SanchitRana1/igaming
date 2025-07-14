const imgPath = '/assets/images/stock-images/';

const affiliatePageTextContent = {
  affiliateBannerContent: {
    bgImgSrc: `${imgPath}landing-betski-banner-bg-img-01.webp`,
    statisticsData: [
      { statisticsText: '21.6M', statisticsLabelText: 'Worldwide Customers' },
      { statisticsText: '32', statisticsLabelText: 'Payment Methods' },
      { statisticsText: '16', statisticsLabelText: 'Languages Supported' },
    ],
  },

  faqTextContent: {
    headingText: 'FAQ',
    faqAccordionData: [
      { id: 'panel1', title: 'What is the Stake Affiliate Program?', content: 'Content for Accordion 1' },
      { id: 'panel2', title: 'Who can join the Betski Affiliate Program?', content: 'Content for Accordion 2' },
      { id: 'panel3', title: 'How do I join the Betski Affiliate Program?', content: 'Content for Accordion 3' },
      {
        id: 'panel4',
        title: 'What are the benefits of joining the Betski Affiliate Program?',
        content: 'Content for Accordion 4',
      },
    ],
  },
};

export default affiliatePageTextContent;
