// import { Box, CircularProgress, TableCell, TableRow, Typography } from '@mui/material';
// import { useDispatch, useSelector } from 'react-redux';
// import dayjs from 'dayjs';
// import { useTranslation } from 'react-i18next';
// import React, { useEffect } from 'react';
// import { BET_FILTER, BET_STATUS, DATE_FORMAT } from '../../../constants';
// import { checkIs2Column, getOddName } from '../../../utils/sportsBookHelper';
// import OutcomePrice from '../shared/OutcomePrice';
// import { getCashoutStart } from '../../../redux-saga/sportsbook/myBets/myBets.redux';
// import CashoutBtn from './CashoutBtn';
// import { BasketballIcon } from '../../../assets/icons';

// const TransactionRow = ({ headRef }) => {
//   const { loading, transactions } = useSelector((state) => state.sportsbook.myBets);
//   const { i18n, t } = useTranslation();
//   const dispatch = useDispatch();

//   const handleCashout = (betslipId) => {
//     if (betslipId) {
//       dispatch(getCashoutStart({ betslipId }));
//     }
//   };

//   useEffect(() => {
//     headRef.current.scrollIntoView({
//       behavior: 'smooth',
//       block: 'end',
//       inline: 'nearest',
//     });
//   }, [ transactions, headRef, loading ]);

//   return loading ? (
//     <TableRow>
//       <TableCell colSpan={10}>
//         <Box display="flex" justifyContent="center" alignItems="center">
//           <CircularProgress />
//         </Box>
//       </TableCell>
//     </TableRow>
//   ) : (
//     transactions.map((transaction) => (
//       <TableRow key={`${ transaction?.betslipId }${ transaction?.createdAt }`}>
//         <TableCell>
//           <Typography textAlign="left" className="text-grey">
//             {dayjs(transaction.createdAt).format(`${ DATE_FORMAT } HH:mm:ss`)}
//           </Typography>
//         </TableCell>
//         <TableCell>
//           <Typography textAlign="center" className="text-grey">
//             {transaction?.betslipId || ''}
//           </Typography>
//         </TableCell>
//         <TableCell>
//           <Box className="text-wrap">
//             {transaction.bets.map((bet) => {
//               const { is2Column } = checkIs2Column(bet?.market?.specifier);
//               const oddName = getOddName(
//                 bet?.outcome?.marketOutcome?.outcomeName[ i18n.language ],
//                 bet?.outcome?.specialBetValue,
//                 is2Column
//               );
//               return (
//                 <Box display="flex" alignItems="center" gap={1}>
//                   <Box className="sport-cell">
//                     <Box className="img-box">
//                       <BasketballIcon />
//                     </Box>
//                     <Typography textAlign="left">{bet?.sport?.sportName?.[ i18n.language ] || ''}</Typography>
//                   </Box>
//                   <Box className="text-box" key={bet?.betId}>
//                     <Typography textAlign="left" variant="h6">
//                       ({oddName || '-'}) <OutcomePrice oddValue={bet?.outcome?.odd} />
//                     </Typography>
//                     <Typography textAlign="left" className="text-grey small-text">
//                       ID - {bet?.betId}
//                     </Typography>
//                     <Typography textAlign="left" className="text-grey small-text">
//                       {bet?.tournament?.tournamentName?.[ i18n.language ] || ''}
//                     </Typography>
//                     <Typography textAlign="left" className="text-grey small-text">
//                       {`${ bet?.awayTeam?.teamName?.[ i18n.language ] || '' } @ ${ bet?.homeTeam?.teamName?.[ i18n.language ] || '' }`}
//                     </Typography>
//                   </Box>
//                 </Box>
//               );
//             })}
//           </Box>
//         </TableCell>
//         <TableCell>
//           <Typography textAlign="center">USD</Typography>
//           {/* <Box className="currency-cell">
//             <Typography textAlign="center">USD</Typography>
//           </Box> */}
//         </TableCell>
//         <TableCell>
//           <Typography textAlign="right">{transaction?.stake || ''}</Typography>
//         </TableCell>
//         <TableCell>
//           <Typography textAlign="right">{Number(transaction?.possibleWinAmount).toFixed(2) || '-'}</Typography>
//         </TableCell>
//         <TableCell>
//           <Box className="result-cell">
//             <Typography textAlign="right">{BET_STATUS?.[ transaction?.settlementStatus ] || ''}</Typography>
//             {transaction.settlementStatus === BET_FILTER.IN_GAME ? (
//               <CashoutBtn handleCashout={handleCashout} betslipId={transaction?.betslipId} t={t} />
//             ) : null}
//           </Box>
//         </TableCell>
//       </TableRow>
//     ))
//   );
// };

// export default TransactionRow;
