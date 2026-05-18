import FacebookIcon from '../../../../assets/icons/Facebook';
import InstagramIcon from '../../../../assets/icons/Instagram';
import LinkedinIcon from '../../../../assets/icons/Linkedin';
import TwitterXIcon from '../../../../assets/icons/Twitter-X';

const faqTextContent = {
  faqAccordionData: [
    {
      id: 'panel1',
      title: 'How do I deposit?',
      content: (
        <>
          We offer instant crypto deposits with no KYC. FIAT options are also available (methods may vary by country).
          <br />
          <br />
          Choose a deposit method in your Wallet, enter the amount, and confirm. Quick and easy!
        </>
      ),
    },
    {
      id: 'panel2',
      title: 'What Bonuses/Rewards can I receive?',
      content:
        'We have daily reloads, instant rakebacks, daily bonus, weekly bonus, monthly bonus, token rewards, Level up and Tier up, and exclusive prize drops.',
    },
    {
      id: 'panel3',
      title: 'VIP Program Information',
      content: 'Wager more to level up and unlock better rewards, cashback, luxury prizes, and personal support.',
    },
    {
      id: 'panel4',
      title: 'How can I transfer my VIP Status from another site?',
      content: 'Just contact support with proof of your status—we’ll match it!',
    },
    {
      id: 'panel5',
      title: 'What is the $Betski Token, and how does it work?',
      content: (
        <>
          $Betski is our platform token —{' '}
          <a href="https://invest.betski.com" target="_blank" rel="nofollow noopener noreferrer">
            buy it now here
          </a>
          , stake it to collect rewards and VIP perks, and remember: every wager you place boosts your slice of the next
          $Betski airdrop.,
        </>
      ),
    },
  ],

  welcomeSocialContent: [
    { socialIcon: <FacebookIcon />, href: 'https://www.facebook.com/', external: true },
    { socialIcon: <LinkedinIcon />, href: 'https://in.linkedin.com/', external: true },
    { socialIcon: <InstagramIcon />, href: 'https://www.instagram.com/', external: true },
    { socialIcon: <TwitterXIcon />, href: 'https://x.com/', external: true },
  ],
};

export default faqTextContent;
