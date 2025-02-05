// /* eslint-disable computed-property-spacing */
// import React from 'react';
// import { Box, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
// import { useSelector } from 'react-redux';
// import { StarIcon } from '../../assets/icons';
// import CustomTableWrapper from '../../components/common-ui/CustomTable/style';

// const HowToEarn = () => {
//   const { howToEarnDetails } = useSelector((state) => state.airDrop);

//   return howToEarnDetails ? (
//     <>
//       <Box className="table-text-box">
//         <Typography variant="h6" className="title-text">
//           How to Earn
//         </Typography>
//         <Typography variant="body1" className="pera-text">
//           Earn points by playing your favorite games. Each game category offers a unique points multiplier, maximizing
//           your earning potential as you play.
//         </Typography>
//       </Box>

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
//               {Object.keys(howToEarnDetails)?.map((el) => (
//                 <TableRow>
//                   <TableCell>
//                     <Typography textAlign="left" style={{ textTransform: 'capitalize' }}>
//                       {el}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography textAlign="center">$100.00</Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Box className="earns-box">
//                       <Typography textAlign="right">{howToEarnDetails[el] * 100} pts</Typography>
//                       <StarIcon />
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ))}
//               {/* <TableRow>
//                 <TableCell>
//                   <Typography textAlign="left">Slots</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">$100.00</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box className="earns-box">
//                     <Typography textAlign="right">20 pts</Typography>
//                     <StarIcon />
//                   </Box>
//                 </TableCell>
//               </TableRow>
//               <TableRow>
//                 <TableCell>
//                   <Typography textAlign="left">Sports</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">$100.00</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box className="earns-box">
//                     <Typography textAlign="right">10 pts</Typography>
//                     <StarIcon />
//                   </Box>
//                 </TableCell>
//               </TableRow> */}
//             </TableBody>
//           </Table>
//         </CustomTableWrapper>
//       </Box>
//     </>
//   ) : (
//     ''
//   );
// };

// export default HowToEarn;
