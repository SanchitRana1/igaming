// /* eslint-disable template-curly-spacing */
// /* eslint-disable no-unused-vars */
// import React, { useRef } from 'react';
// import { useTheme } from '@emotion/react';
// import { useTranslation } from 'react-i18next';
// import { Box, CircularProgress, Grid, Typography } from '@mui/material';
// // import { LoginFormWrapper, SubmitLoaderWrapper } from '../style';
// // import { CustomMainButton } from '../../../common-ui/CustomButtons/CustomButton';
// import PinInput from 'react-pin-input';
// import usePinForm from './usePinForm';
// import AuthFormWrapper from '../style';
// import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';

// const PinForm = () => {
//   const theme = useTheme();
//   const { t } = useTranslation();
//   const pinEle = useRef();
//   const {
//     handleVerification,
//     codeVerificationLoading,
//     setPin,
//     setIndex,
//     pinLength,
//     verificationMessage,
//     handleResendClick,
//     resendOTPLoading,
//     resendDisabled,
//     countdown,
//   } = usePinForm(pinEle);

//   return (
//     <AuthFormWrapper>
//       <Typography variant="h1" className="dialog-title">
//         {t('LOGIN_SIGNUP.VERIFY_ACCOUNT')}
//       </Typography>
//       <Typography variant="span" style={{ display: 'flex', justifyContent: 'center' }}>
//         {verificationMessage}
//       </Typography>
//       <Box className="form-wrap">
//         <Box component="form" noValidate>
//           <Grid container spacing={0.75}>
//             <Grid item xs={12} lg={12}>
//               <PinInput
//                 length={pinLength}
//                 initialValue=""
//                 // secret
//                 // secretDelay={100}
//                 onChange={(value, index) => {
//                   setPin(value);
//                   setIndex(index);
//                 }}
//                 type="numeric"
//                 inputMode="number"
//                 style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}
//                 inputStyle={{ borderColor: 'grey', color: '#fff' }}
//                 inputFocusStyle={{ borderColor: '#d824e7' }}
//                 onComplete={(value, index) => {
//                   setPin(value);
//                   setIndex(index);
//                 }}
//                 autoSelect
//                 regexCriteria={/^[ A-Za-z0-9_@./#&+-]*$/}
//                 ref={pinEle}
//               />
//             </Grid>
//             <Grid item xs={12} lg={12}>
//               <CustomButton disabled={codeVerificationLoading} fullWidth onClick={() => handleVerification()}>
//                 {!codeVerificationLoading ? t('COMMON.SUBMIT') : <CircularProgress />}
//               </CustomButton>
//             </Grid>
//             <Grid item xs={12} lg={12}>
//               <Box display="flex" justifyContent="center" gap={0.5} mt={0.5}>
//                 <Typography variant="caption">
//                   {!resendDisabled ? (
//                     <>
//                       Didn&rsquo;t receive email?{' '}
//                       <Typography variant="button" onClick={handleResendClick}>
//                         {!resendOTPLoading ? t('LOGIN_SIGNUP.RESEND_OTP') : <CircularProgress />}
//                       </Typography>
//                     </>
//                   ) : (
//                     `Resend OTP in ${countdown} seconds`
//                   )}

//                   {/* Does&rsquo;nt received email?
//                   <Typography
//                     variant="button"
//                     disabled={codeVerificationLoading || resendOTPLoading}
//                     onClick={() => handleResendClick()}
//                   >
//                     {!resendOTPLoading ? t('LOGIN_SIGNUP.RESEND_OTP') : <SubmitLoaderWrapper />}
//                   </Typography> */}
//                 </Typography>
//               </Box>
//             </Grid>
//           </Grid>
//         </Box>
//       </Box>
//           </AuthFormWrapper>

//   );
// };

// export default PinForm;
