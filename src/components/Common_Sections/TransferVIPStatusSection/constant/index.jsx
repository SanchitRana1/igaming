// import { Box, Typography } from '@mui/material';
// import ReliabilityIcon from '../../../../assets/icons/Reliability';
// import ReviewIcon from '../../../../assets/icons/Review';
import { getLocalizedImageSrc } from '@helpers/helper';

const imgPath = '/assets/images/stock-images/';

const transferVIPStatusBannerContent = () => ({
  // titleText: 'Transfer Your VIP Status to Betski',
  // subtitleText: 'Already a VIP elsewhere? Bring your status and start enjoying instant and exclusive rewards!',
  // paraText: (
  //   <Box className="list-text-box">
  //     <Typography variant="body1" className="list-item">
  //       <ReliabilityIcon />
  //       Keep your perks: Get matched based on your current level in other platforms
  //     </Typography>
  //     <Typography variant="body1" className="list-item">
  //       <ReviewIcon />
  //       Just submit your proof. We'll review it within 24 hours.
  //     </Typography>
  //   </Box>
  // ),
  // characterImgSrc: `${imgPath}transfer-vip-status-character-img-01.webp`,
  // btnText: t('contactSupportToApply'),
  bgImgSrc: getLocalizedImageSrc(`${imgPath}new-transfer-vip-status-banner-img.webp`),
  bgMobileImgSrc: getLocalizedImageSrc(`${imgPath}new-mobile-transfer-vip-status-banner-img.webp`),
});

export default transferVIPStatusBannerContent;
