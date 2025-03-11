// /* eslint-disable array-bracket-spacing */
// import React, { useEffect, useState } from 'react';
// import {
//   Box,
//   Pagination,
//   Paper,
//   Skeleton,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   Typography,
// } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import { useDispatch } from 'react-redux';
// import Decimal from 'decimal.js-light';
// import dayjs from 'dayjs';
// import CustomTableWrapper from '../../components/common-ui/CustomTable/style';
// import NoDataFound from '../../components/common-ui/NoDataFound';
// import { fetchRefferedUsersStart } from '../../redux-saga/affiliate/affiliate.redux';
// import { formatCurrency } from '../../helpers/helper';

// const RefferedUsers = ({ loading, data }) => {
//   const { t } = useTranslation();
//   const dispatch = useDispatch();
//   const [page, setPage] = useState(1);
//   const limit = 10;
//   const pageCount = Math.ceil(new Decimal(data.count || 0).dividedBy(limit || 1));

//   useEffect(() => {
//     dispatch(fetchRefferedUsersStart({ pageNo: 1, limit }));
//   }, [dispatch]);

//   const handlePageChange = (_, value) => {
//     dispatch(fetchRefferedUsersStart({ pageNo: value, limit }));
//     setPage(value);
//   };

//   return (
//     <CustomTableWrapper component={Paper}>
//       <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell>
//               <Typography textAlign="Left">{t('AFFILIATE.USERNAME')}</Typography>
//             </TableCell>
//             <TableCell>
//               <Typography textAlign="right">{t('AFFILIATE.REFERAL_CODE')}</Typography>
//             </TableCell>
//             <TableCell>
//               <Typography textAlign="right">{t('AFFILIATE.WAGERED')}</Typography>
//             </TableCell>
//             <TableCell>
//               <Typography textAlign="right">{t('AFFILIATE.EARNED_COMMISSION')}</Typography>
//             </TableCell>
//             <TableCell>
//               <Typography textAlign="right">{t('AFFILIATE.REFFERED_AT')}</Typography>
//             </TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {loading ? (
//             // eslint-disable-next-line array-bracket-spacing
//             [...Array(10).keys()].map((item) => (
//               <TableRow key={item}>
//                 {[...Array(4).keys()].map((column) => (
//                   <TableCell key={column}>
//                     <Typography textAlign="left">
//                       <Skeleton />
//                     </Typography>
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))
//           ) : data?.usersData?.length ? (
//             <>
//               {data?.usersData?.map((user) => (
//                 <TableRow key={user.id}>
//                   <TableCell>
//                     <Box className="code-cell">
//                       <Box className="img-box">
//                         <img src="/assets/images/stock-images/rewards-level/silver.png" alt="Rewards Thumbnail" />
//                       </Box>
//                       <Typography textAlign="left">{user?.username}</Typography>
//                     </Box>
//                   </TableCell>
//                   <TableCell>
//                     <Typography textAlign="right">{user?.code}</Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography textAlign="right">$&nbsp;{formatCurrency(user?.totalBetAmount)}</Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography textAlign="right">$&nbsp;{formatCurrency(user?.commissionRateAmount)}</Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography textAlign="right" className="text-grey">
//                       {dayjs(user?.createdAt).format('MMM D, YYYY')}
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ))}
//               <TableRow>
//                 <TableCell colSpan={4}>
//                   <Pagination
//                     disabled={loading || !data?.usersData?.length}
//                     count={pageCount}
//                     color="primary"
//                     page={page}
//                     onChange={handlePageChange}
//                   />
//                 </TableCell>
//               </TableRow>
//             </>
//           ) : (
//             <TableRow>
//               <TableCell colSpan={4}>
//                 <NoDataFound />
//               </TableCell>
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>
//     </CustomTableWrapper>
//   );
// };

// export default RefferedUsers;
