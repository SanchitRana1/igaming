// /* eslint-disable template-curly-spacing */
// import React from 'react';
// import { Box, Grid, Typography } from '@mui/material';
// import i18next from 'i18next';
// import { ProfileWrapper } from '../style';
// import AffiliateWrapper from './style';
// import { CustomTextField } from '../../../components/common-ui/CustomFormInputs/CustomFormInputs';
// import { CustomSkewMainButton } from '../../../components/common-ui/CustomButtons/CustomButton';
// import notify from '../../../helpers/notify.helpers';

// const Affiliate = () => {
//   const affiliateLink = `${window.location.origin}/register?aff=n4ln2hk0d3p4`;
//   const copyToClipboard = () => {
//     navigator.clipboard
//       .writeText(affiliateLink)
//       .then(() => {
//         notify('SUCCESS', i18next.t('COMMON.COPY_TO_CLIPBOARD_SUCCESS'));
//       })
//       .catch(() => {
//         notify('ERROR', i18next.t('COMMON.COPY_TO_CLIPBOARD_FAILURE'));
//       });
//   };
//   return (
//     <ProfileWrapper>
//       <AffiliateWrapper>
//         <Box className="affiliate-container">
//           <Box className="heading-box">
//             <Typography variant="h5" className="heading-text">
//               Affiliate
//             </Typography>
//             <Box className="text-wrap">
//               <Box className="text-box">
//                 <Typography variant="h6" className="text-1">
//                   Referred Users
//                 </Typography>
//                 <Typography variant="h5" className="text-2">
//                   12
//                 </Typography>
//               </Box>
//               <Box className="text-box">
//                 <Typography variant="h6" className="text-1">
//                   Total Earnings
//                 </Typography>
//                 <Typography variant="h5" className="text-2">
//                   $2,500
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>

//           <Box className="form-box">
//             <Typography variant="body1" className="pera-text">
//               Experience the ebb and flow of thrilling online casino action, tailored bonuses that
//               ripple through your account, and a stream of promotions as refreshing as a cool,
//               cascading waterfall. The Water Tier is for those who move with the grace and
//               unpredictability of water.
//             </Typography>

//             <Grid container spacing={1.5} justifyContent="center">
//               <Grid item xs={12} md={10}>
//                 <Box className="form-grp-wrap">
//                   <CustomTextField fullwidth type="text" defaultValue={affiliateLink} />
//                   <CustomSkewMainButton onClick={copyToClipboard}>Copy Link</CustomSkewMainButton>
//                 </Box>
//               </Grid>
//             </Grid>
//           </Box>
//         </Box>

//         <Box className="earning-container">
//           <Box className="text-box">
//             <Typography variant="subtitle1" className="title-text">
//               Unclaimed Earnings
//             </Typography>
//             <Typography variant="subtitle1" className="text">
//               $25.65
//             </Typography>
//             <Typography variant="button" className="text-btn">
//               CLAIM
//             </Typography>
//           </Box>
//         </Box>
//       </AffiliateWrapper>
//     </ProfileWrapper>
//   );
// };
// export default Affiliate;
