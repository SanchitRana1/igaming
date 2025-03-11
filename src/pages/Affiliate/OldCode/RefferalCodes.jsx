// /* eslint-disable template-curly-spacing */
// /* eslint-disable array-bracket-spacing */
// import React, { useEffect, useState } from 'react';
// import {
//   Box,
//   IconButton,
//   // IconButton,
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
// import { t } from 'i18next';
// import dayjs from 'dayjs';
// import { useDispatch } from 'react-redux';
// import Decimal from 'decimal.js-light';
// import CustomTableWrapper from '../../components/common-ui/CustomTable/style';
// import NoDataFound from '../../components/common-ui/NoDataFound';
// import notify from '../../helpers/notify.helpers';
// import { fetchCreatedCodesStart, getUserRefferalReportStart } from '../../redux-saga/affiliate/affiliate.redux';
// import { getUserWalletsStart } from '../../redux-saga/user/user.redux';
// import { CopyIcon } from '../../assets/icons';

// const RefferalCodes = ({ loading, data, isAffiliateEnabled, createCodeSuccess, claimSuccess }) => {
//   const [page, setPage] = useState(1);
//   const dispatch = useDispatch();
//   const limit = 10;
//   const pageCount = Math.ceil(new Decimal(data?.count || 0).dividedBy(limit || 1));

//   const copyToClipboard = async (code) => {
//     if (!isAffiliateEnabled) {
//       notify('ERROR', t('AFFILIATE.AFFILIATE_DISABLED'));
//       return;
//     }
//     if (code?.isExpired) {
//       notify('ERROR', t('AFFILIATE.CODE_EXPIRED'));
//       return;
//     }
//     if (window.isSecureContext && navigator?.clipboard) {
//       const affiliateLink = `${window.location.origin}/register?aff=${code?.code}`;
//       await navigator.clipboard
//         ?.writeText(affiliateLink)
//         .then(() => {
//           notify('SUCCESS', t('AFFILIATE.COPY_TO_CLIPBOARD_SUCCESS'));
//         })
//         .catch(() => {
//           notify('ERROR', t('AFFILIATE.COPY_TO_CLIPBOARD_FAILURE'));
//         });
//     }
//   };

//   useEffect(() => {
//     dispatch(fetchCreatedCodesStart({ pageNo: 1, limit }));
//     dispatch(getUserRefferalReportStart());
//     dispatch(getUserWalletsStart());
//   }, [dispatch]);

//   const handlePageChange = (event, value) => {
//     dispatch(fetchCreatedCodesStart({ pageNo: value, limit }));
//     setPage(value);
//   };

//   useEffect(() => {
//     if (createCodeSuccess || claimSuccess) {
//       dispatch(getUserRefferalReportStart());
//       dispatch(fetchCreatedCodesStart({ pageNo: 1, limit: 10 }));
//       setPage(1);
//     }
//   }, [dispatch, createCodeSuccess, claimSuccess]);

//   return (
//     <CustomTableWrapper component={Paper}>
//       <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell>
//               <Typography textAlign="Left">Code</Typography>
//             </TableCell>
//             {/* <TableCell>
//             <Typography textAlign="right">Users</Typography>
//           </TableCell>
//           <TableCell>
//             <Typography textAlign="right">Wagered</Typography>
//           </TableCell> */}
//             <TableCell>
//               <Typography textAlign="right">Created At</Typography>
//             </TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {loading ? (
//             // eslint-disable-next-line array-bracket-spacing
//             [...Array(10).keys()].map((item) => (
//               <TableRow key={item}>
//                 {[...Array(2).keys()].map((column) => (
//                   <TableCell key={column}>
//                     <Typography textAlign="left">
//                       <Skeleton />
//                     </Typography>
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))
//           ) : data?.rows?.length ? (
//             <>
//               {data?.rows?.map((code) => (
//                 <TableRow key={code?.id}>
//                   <TableCell>
//                     <Box className="code-cell">
//                       <IconButton
//                         onClick={() => {
//                           copyToClipboard(code);
//                         }}
//                       >
//                         <CopyIcon />
//                       </IconButton>
//                       <Typography
//                         textAlign="left"
//                         onClick={() => {
//                           copyToClipboard(code);
//                         }}
//                         style={{ userSelect: 'text', marginRight: '8px', cursor: 'pointer' }}
//                       >
//                         {code?.code}
//                       </Typography>
//                     </Box>
//                   </TableCell>
//                   {/* <TableCell>
//             <Typography textAlign="right">YEET123</Typography>
//           </TableCell>
//           <TableCell>
//             <Typography textAlign="right">$12,525.35</Typography>
//           </TableCell> */}
//                   <TableCell>
//                     <Typography textAlign="right" className="text-grey">
//                       {dayjs(code?.createdAt).format('MMM D, YYYY') || '-'}
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ))}
//               <TableRow>
//                 <TableCell colSpan={4}>
//                   <Pagination
//                     disabled={loading || !data?.rows?.length}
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

// export default RefferalCodes;
