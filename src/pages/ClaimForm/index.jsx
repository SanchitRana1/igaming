// /* eslint-disable no-unused-vars */
// /* eslint-disable array-bracket-spacing */
// import React, { useCallback, useEffect, useState } from 'react';
// import { Grid, MenuItem, Typography, Box } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import { useDispatch, useSelector } from 'react-redux';
// import Decimal from 'decimal.js-light';
// import ClaimFormWrapper from './style';
// import { CustomSelect, CustomTextField } from '../../components/common-ui/CustomFormInputs/CustomFormInputs';
// import { CaretDownIcon } from '../../assets/icons';
// import { CustomPrimaryButton } from '../../components/common-ui/CustomButtons/CustomButton';
// import { claimEarningsStart } from '../../redux-saga/affiliate/affiliate.redux';
// import { claimBonusStart } from '../../redux-saga/bonus/bonus.redux';
// import { getUserWalletsStart } from '../../redux-saga/user/user.redux';

// const ClaimForm = ({ bonusData, from }) => {
//   const { userWallets } = useSelector((state) => state.user);
//   const dispatch = useDispatch();
//   const { t } = useTranslation();
//   const [currency, setCurrency] = useState('');
//   const [errorMsg, setErrorMsg] = useState('');

//   const handleCurrencyChange = (val) => {
//     setCurrency(val);
//     setErrorMsg('');
//   };

//   const safeMultiply = (num1, num2, fallback = '0') => {
//     const numA = Number(num1);
//     const numB = Number(num2);
//     if (Number.isNaN(numA) || Number.isNaN(numB) || numB === 0) {
//       return fallback;
//     }
//     return new Decimal(numA).times(numB).toFixed(9);
//   };

//   const getWalletTypes = useCallback(() => {
//     if (!userWallets) {
//       return [];
//     }
//     return userWallets.map((wallet) => (
//       <MenuItem key={wallet?.currency?.code} value={wallet}>
//         {wallet?.currency?.code}
//       </MenuItem>
//     ));
//   }, [userWallets]);

//   useEffect(() => {
//     dispatch(getUserWalletsStart());
//   }, [dispatch]);

//   const handleClaim = () => {
//     if (!currency) {
//       setErrorMsg(t('AFFILIATE.CURRENCY_REQUIRED'));
//     } else {
//       const data = {
//         ...bonusData,
//         walletId: currency?.id,
//         currencyId: currency?.currency?.id,
//         // code: currency?.currency?.code,
//       };
//       switch (from) {
//         case 'affilaite': {
//           dispatch(claimEarningsStart(data));
//           break;
//         }
//         case 'bonus': {
//           dispatch(claimBonusStart(data));
//           break;
//         }
//         default: {
//           dispatch(claimEarningsStart(data));
//           break;
//         }
//       }
//     }
//   };

//   return (
//     <ClaimFormWrapper>
//       <Typography variant="h1" className="dialog-title">
//         {t('AFFILIATE.CLAIM_YOUR_BONUS')}
//       </Typography>
//       <Box style={{ marginBottom: '20px' }}>
//         <Grid item xs={12} style={{ marginBottom: '20px' }}>
//           <CustomTextField
//             id="bonusData"
//             value={bonusData?.claimedAmount}
//             disabled
//             error={!bonusData?.claimedAmount}
//             label={t('AFFILIATE.CLAIMING_AMOUNT')}
//             fullWidth
//             type="text"
//           />
//         </Grid>
//         <Grid item xs={12}>
//           {currency?.currency?.code ? (
//             <Typography variant="span" className="converted-amount">
//               {safeMultiply(bonusData?.claimedAmount, currency?.currency?.exchangeRate, '0')} {currency?.currency?.code}
//               (approx)
//             </Typography>
//           ) : (
//             ''
//           )}
//           <CustomSelect
//             fullWidth
//             value={currency}
//             label={errorMsg || t('AFFILIATE.CURRENCY')}
//             onChange={(e) => handleCurrencyChange(e.target.value)}
//             error={!!errorMsg}
//             displayEmpty
//             inputLabel={errorMsg || t('AFFILIATE.CURRENCY')}
//             IconComponent={CaretDownIcon}
//           >
//             <MenuItem disabled value="">
//               {t('AFFILIATE.SELECT_CURRENCY')}
//             </MenuItem>
//             {getWalletTypes()}
//           </CustomSelect>
//         </Grid>
//       </Box>
//       <CustomPrimaryButton fullWidth onClick={() => handleClaim()}>
//         {t('AFFILIATE.CLAIM')}
//       </CustomPrimaryButton>
//     </ClaimFormWrapper>
//   );
// };

// export default ClaimForm;
