import FacebookIcon from '../../../../assets/icons/Facebook';
import InstagramIcon from '../../../../assets/icons/Instagram';
import LinkedinIcon from '../../../../assets/icons/Linkedin';
import TwitterXIcon from '../../../../assets/icons/Twitter-X';

const faqTextContent = {
  faqAccordionData: [
    { id: 'panel1', title: 'How do I deposit?', content: 'Content for Accordion 1' },
    { id: 'panel2', title: 'How do I Buy Crypto/Deposit with card?', content: 'Content for Accordion 2' },
    { id: 'panel3', title: 'VIP Program Information', content: 'Content for Accordion 3' },
    { id: 'panel4', title: 'How can I transfer my VIP Status from another site?', content: 'Content for Accordion 4' },
    { id: 'panel5', title: 'Sportsbook Information', content: 'Content for Accordion 5' },
  ],

  welcomeSocialContent: [
    { socialIcon: <FacebookIcon />, href: '#', external: true },
    { socialIcon: <LinkedinIcon />, href: '#', external: true },
    { socialIcon: <InstagramIcon />, href: '#', external: true },
    { socialIcon: <TwitterXIcon />, href: '#', external: true },
  ],
};

export default faqTextContent;
