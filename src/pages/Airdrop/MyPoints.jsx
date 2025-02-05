// /* eslint-disable computed-property-spacing */
// import React from 'react';
// import { Box, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
// import { useSelector } from 'react-redux';
// import { StarIcon } from '../../assets/icons';
// import CustomTableWrapper from '../../components/common-ui/CustomTable/style';

// const MyPoints = () => {
//   const { userInfo } = useSelector((state) => state.airDrop);

//   return userInfo ? (
//     <Box className="table-text-box">
//       <Typography variant="h6" className="title-text">
//         My Points
//       </Typography>
//       <Typography variant="body1" className="pera-text">
//         Earn points by playing your favorite games. Each game category offers a unique points multiplier, maximizing
//         your earning potential as you play.
//       </Typography>

//       <Box className="earns-table-wrap">
//         <CustomTableWrapper component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>
//                   <Typography textAlign="left">Game Type</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">Wager Amount</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="right">Earn</Typography>
//                 </TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               <TableRow>
//                 <TableCell>
//                   <Typography textAlign="left">Slots</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">
//                     $
//                     {userInfo?.totalPointsReports[0]
//                       ? Number(userInfo?.totalPointsReports[0]?.totalSlotesBetAmount).toFixed(2)
//                       : '0'}
//                   </Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box className="earns-box">
//                     <Typography textAlign="right">
//                       {parseInt(Number(userInfo?.totalPointsReports[0]?.slotesPoints), 10) || '0'} pts
//                     </Typography>
//                     <StarIcon />
//                   </Box>
//                 </TableCell>
//               </TableRow>
//               <TableRow>
//                 <TableCell>
//                   <Typography textAlign="left">Originals</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">
//                     $
//                     {userInfo?.totalPointsReports[0]
//                       ? Number(userInfo?.totalPointsReports[0]?.totalOriginalsBetAmount).toFixed(2)
//                       : '0.00'}
//                   </Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box className="earns-box">
//                     <Typography textAlign="right">
//                       {parseInt(Number(userInfo?.totalPointsReports[0]?.originalsPoints), 10) || '0'} pts
//                     </Typography>
//                     <StarIcon />
//                   </Box>
//                 </TableCell>
//               </TableRow>

//               <TableRow>
//                 <TableCell>
//                   <Typography textAlign="left">Sports</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">
//                     $
//                     {userInfo?.totalPointsReports[0]
//                       ? Number(userInfo?.totalPointsReports[0]?.totalSportsBetAmount).toFixed(2)
//                       : '0.00'}
//                   </Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box className="earns-box">
//                     <Typography textAlign="right">
//                       {parseInt(Number(userInfo?.totalPointsReports[0]?.sportsPoints), 10) || '0'} pts
//                     </Typography>
//                     <StarIcon />
//                   </Box>
//                 </TableCell>
//               </TableRow>
//             </TableBody>
//           </Table>
//         </CustomTableWrapper>
//       </Box>
//     </Box>
//   ) : (
//     ''
//   );
// };

// export default MyPoints;
