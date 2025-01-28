import React from 'react'; // Ensure React is imported
import ExternalLinkIcon from '../../../../assets/icons/External-Link';
import FacebookIcon from '../../../../assets/icons/Facebook';
import LinkedinIcon from '../../../../assets/icons/Linkedin';
import InstagramIcon from '../../../../assets/icons/Instagram';
import TwitterXIcon from '../../../../assets/icons/Twitter-X';

const footerTextContent = {
  footerLinksContent: [
    {
      titleText: 'Awareness',
      linksContent: [
        { linkText: 'The Signs', href: '#', external: false },
        { linkText: 'Take Control', href: '#', external: false },
        { linkText: 'Quiz Time', href: '#', external: false },
      ],
    },
    {
      titleText: 'Explore',
      linksContent: [
        { linkText: 'Myth or Fact', href: '#', external: false },
        {
          linkText: 'Casino',
          href: '#',
          externalIcon: <ExternalLinkIcon />,
          external: true,
        },
        {
          linkText: 'Sports Results',
          href: '#',
          externalIcon: <ExternalLinkIcon />,
          external: true,
        },
        {
          linkText: 'Sportsbook',
          href: '#',
          externalIcon: <ExternalLinkIcon />,
          external: true,
        },
      ],
    },
    {
      titleText: 'Information',
      linksContent: [
        { linkText: 'Terms of Use', href: '#', external: false },
        { linkText: 'Betting Rules', href: '#', external: false },
        { linkText: 'Privacy Policy', href: '#', external: false },
        { linkText: 'Contact Us', href: '#', external: false },
      ],
    },
    {
      titleText: 'How To',
      linksContent: [
        { linkText: 'Deposit', href: '#', external: false },
        { linkText: 'Withdraw', href: '#', external: false },
        { linkText: 'Place Bet', href: '#', external: false },
      ],
    },
    {
      titleText: 'About Us',
      linksContent: [
        { linkText: 'Our Story', href: '#', external: false },
        {
          linkText: 'Our Blog',
          href: '#',
          externalIcon: <ExternalLinkIcon />,
          external: true,
        },
      ],
    },
  ],
  footerSocialContent: [
    { socialIcon: <FacebookIcon />, href: '#', external: true },
    { socialIcon: <LinkedinIcon />, href: '#', external: true },
    { socialIcon: <InstagramIcon />, href: '#', external: true },
    { socialIcon: <TwitterXIcon />, href: '#', external: true },
  ],
  brandLogo: '../../../../../public/assets/images/stock-images/brand-logo.webp',
  copyrightText: '© 2024 Betski | All Rights Reserved.',
  paraText_01:
    'Never let anyone steal your joy. Not even us. Call 1-800 GAMBLER (426-4537) if your gambling is stealing your joy.',
  paraText_02:
    'Betski is owned and operated by Betski International LTD. registration number: 00000000, registered address: Sea Urchin street, Ambergris Caye, San Pedro, Belize. Betski is licensed and regulated by the Government of the Autonomous Island of Anjouan, Union of Comoros and operates under License No. AAA-000000-0000. Betski has passed all regulatory compliance and is legally authorized to conduct gaming operations for any and all games of chance and wagering.',
  footerContactContent: [
    { labelText: 'Support:', linkText: 'support@Betski.com', href: '#' },
    { labelText: 'Partners:', linkText: 'partners@Betski.com', href: '#' },
    { labelText: 'Media:', linkText: 'media@Betski.com', href: '#' },
  ],
};

export default footerTextContent;
