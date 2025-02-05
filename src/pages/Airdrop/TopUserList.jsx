// /* eslint-disable template-curly-spacing */
// /* eslint-disable computed-property-spacing */
// import React from 'react';
// import { Box, Paper, Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
// import { useSelector } from 'react-redux';
// import i18next from 'i18next';
// import CustomTableWrapper from '../../components/common-ui/CustomTable/style';
// import { generateRandomKey } from '../../helpers/helper';

// const TopUserList = () => {
//   const { topUsers, userListLoading, userInfo } = useSelector((state) => state.airDrop);
//   const userData = useSelector((state) => state.user.userData);

//   return (
//     <Box className="rank-points-table-wrap">
//       <CustomTableWrapper component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>
//                 <Typography textAlign="left">Rank</Typography>
//               </TableCell>
//               <TableCell>
//                 <Typography textAlign="left">User</Typography>
//               </TableCell>
//               <TableCell>
//                 <Typography textAlign="center">Points</Typography>
//               </TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {userData && userInfo ? (
//               <TableRow className="large-row">
//                 <TableCell>
//                   <Typography textAlign="center">{userInfo?.tiersReports[0]?.rank || '-'}</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box className="level-cell">
//                     <Box className="img-box">
//                       <img
//                         src={userInfo?.tiersReports[0]?.tierImage}
//                         alt={userInfo?.tiersReports[0]?.tierName[i18next?.language]}
//                       />
//                     </Box>
//                     <Typography textAlign="left">{userInfo?.tiersReports[0]?.username}</Typography>
//                   </Box>
//                 </TableCell>
//                 <TableCell>
//                   <Typography textAlign="center">{parseInt(Number(userInfo?.tiersReports[0]?.points), 10)}</Typography>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               ''
//             )}
//             {userListLoading
//               ? Array(15)
//                   .fill('')
//                   .map(() => (
//                     <TableRow key={generateRandomKey()}>
//                       <TableCell>
//                         <Skeleton variant="rectangular" animation="wave" />
//                       </TableCell>
//                       <TableCell>
//                         <Skeleton variant="rectangular" animation="wave" />
//                       </TableCell>
//                       <TableCell>
//                         <Skeleton variant="rectangular" animation="wave" />
//                       </TableCell>
//                     </TableRow>
//                   ))
//               : topUsers?.map((user, index) => (
//                   <TableRow key={`${user?.username}_${user?.id}`}>
//                     <TableCell>
//                       <Typography textAlign="center">{index + 1}</Typography>
//                     </TableCell>
//                     <TableCell>
//                       <Box className="level-cell">
//                         <Box className="img-box">
//                           <img
//                             src={user?.tierCategory?.tierImage}
//                             alt={user?.tierCategory?.tierName[i18next?.language]}
//                           />
//                         </Box>
//                         <Typography textAlign="left">{user?.username}</Typography>
//                       </Box>
//                     </TableCell>
//                     <TableCell>
//                       <Typography textAlign="center">{parseInt(Number(user?.points), 10)}</Typography>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//           </TableBody>
//         </Table>
//       </CustomTableWrapper>
//     </Box>
//   );
// };

// export default TopUserList;
