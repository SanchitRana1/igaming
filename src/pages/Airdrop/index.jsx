// /* eslint-disable array-bracket-spacing */
// import { Box, Grid, Typography, useMediaQuery } from '@mui/material';
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import AirdropWrapper from './style';

// import TopUserList from './TopUserList';
// import { getHowToEarnInfo, getTopUserList, getUsersTierInfo } from '../../redux-saga/airDrop/airdrop.redux';
// import MyPoints from './MyPoints';
// import HowToEarn from './HowToEarn';

// const Airdrop = () => {
//   const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'));
//   const userData = useSelector((state) => state.user.userData);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(getTopUserList());
//     dispatch(getHowToEarnInfo());
//     if (userData) {
//       dispatch(getUsersTierInfo());
//     }
//   }, [dispatch, userData]);

//   return (
//     <AirdropWrapper>
//       <Box className="airdrop-wrap">
//         <Grid container spacing={2}>
//           <Grid item lg={9} md={8} sm={12} xs={12}>
//             <Box className="text-box">
//               <Typography variant="h1" className="title-text">
//                 YEET Airdrop
//               </Typography>
//               <Typography variant="body1" className="pera-text">
//                 The Yeet Token Airdrop is an exciting opportunity for users to earn exclusive cryptocurrency rewards
//                 through their engagement and activity on our site. As users participate in games and complete various
//                 actions, they will accumulate points based on the amount they wager and other specified activities.
//                 These points serve as a measure of user participation and will directly influence the quantity of Yeet
//                 Tokens each participant will receive during the airdrop. The more points you earn, the greater your
//                 share of the Yeet Token distribution will be. Get ready to boost your earnings and enjoy the rewards as
//                 you play!
//               </Typography>
//             </Box>
//           </Grid>

//           {isDesktop ? (
//             <Grid item lg={3} md={4} sm={6}>
//               <Box className="img-box">
//                 <img src="/assets/images/stock-images/airdrop-circle-lines.png" alt="Img" />
//               </Box>
//             </Grid>
//           ) : null}

//           <Grid item lg={6} md={6} sm={12} xs={12}>
//             <HowToEarn />
//           </Grid>

//           {userData ? (
//             <Grid item lg={6} md={6} sm={12} xs={12}>
//               <MyPoints />
//             </Grid>
//           ) : (
//             ''
//           )}

//           <Grid item lg={12} md={12} sm={12} xs={12}>
//             <TopUserList />
//           </Grid>
//         </Grid>
//       </Box>
//     </AirdropWrapper>
//   );
// };

// export default Airdrop;
