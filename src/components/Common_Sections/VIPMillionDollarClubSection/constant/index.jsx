// import { Box, Typography } from '@mui/material';
// import UserPlusIcon from '../../../../assets/icons/User-Plus';
// import StarGiftBoxIcon from '../../../../assets/icons/Star-Gift-Box';
// import CrownIcon from '../../../../assets/icons/Crown';
// import EventIcon from '../../../../assets/icons/Event';
// import WithdrawIcon from '../../../../assets/icons/Withdraw';
// import StarCheckIcon from '../../../../assets/icons/Star-Check';
// import SurpriseGiftBoxIcon from '../../../../assets/icons/Surprise-Gift-Box';
// import LifetimeHeartIcon from '../../../../assets/icons/Lifetime-Heart';
import { getLocalizedImageSrc } from '@helpers/helper';

const imgPath = '/assets/images/stock-images/';

const vipMillionDollarClubBannerContent = () => ({
  // headingText: 'Betski Millionaire Club',
  // titleText: 'Betski Millionaire Club',
  // paraText: (
  //   <Box className="list-text-box">
  //     <Typography variant="body1" className="list-item">
  //       <UserPlusIcon />
  //       Invitation Only access
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <StarGiftBoxIcon />
  //       Tailored Bonus Packages crafted just for you
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <CrownIcon />
  //       Private VIP Host – available 24/7
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <EventIcon />
  //       Invites to Ultra-Luxury Events & Getaways
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <WithdrawIcon />
  //       Higher Withdrawal Limits & Instant Payouts
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <StarCheckIcon />
  //       Early Access to New Features & Games
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <SurpriseGiftBoxIcon />
  //       Surprise Gifts & Custom Rewards
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <LifetimeHeartIcon />
  //       Lifetime Elite Status – once you’re in, you’re family
  //     </Typography>
  //   </Box>
  // ),
  // characterImgSrc: `${imgPath}vip-million-dollar-club-character-img-01.webp`,
  bgImgSrc: getLocalizedImageSrc(`${imgPath}vip-million-dollar-club-banner-img.webp`),
  bgMobileImgSrc: getLocalizedImageSrc(`${imgPath}mobile-vip-million-dollar-club-banner-img.webp`),
});

export default vipMillionDollarClubBannerContent;
