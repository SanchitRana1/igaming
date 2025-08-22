// /* eslint-disable prefer-const */
// /* eslint-disable no-unused-vars */
// /* eslint-disable array-bracket-spacing */
// import { useEffect, useRef, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

// const usePinForm = (pinEle) => {
//   const dispatch = useDispatch();
//   const pinLength = 6;
//   const countdownLength = 60;
//   const { verificationMessage, verificationDetails, codeVerificationLoading, resendOTPLoading, resendOTPSuccess } =
//     useSelector((state) => state.auth);
//   const [pin, setPin] = useState('');
//   const [index, setIndex] = useState(0);
//   const [resendDisabled, setResendDisabled] = useState(false);
//   const [countdown, setCountdown] = useState(countdownLength);

//   useEffect(() => {
//     let timer = null;
//     if (resendOTPSuccess) {
//       timer = setTimeout(() => {
//         setResendDisabled(false);
//         setCountdown(countdownLength);
//       }, countdown * 1000);
//     }
//     return () => clearTimeout(timer);
//   }, [resendOTPSuccess, countdown, pinEle]);

//   const handleVerification = () => {
//     if (pin?.length === pinLength) {
//       dispatch(
//         codeVerificationStart({
//           userId: verificationDetails?.userId,
//           code: pin,
//         })
//       );
//     } else {
//       notify('ERROR', 'Please enter a valid pin!');
//     }
//   };

//   const handleResendOTP = () => {
//     if (pinEle.current) {
//       pinEle.current.clear();
//     }
//     dispatch(
//       resendOTPStart({
//         userId: verificationDetails?.userId,
//       })
//     );
//   };

//   const handleResendClick = () => {
//     if (!resendDisabled) {
//       setResendDisabled(true);
//       let timerCountdown = countdownLength;
//       setCountdown(timerCountdown);
//       const timer = setInterval(() => {
//         timerCountdown -= 1;
//         setCountdown(timerCountdown);
//         if (timerCountdown <= 0) {
//           clearInterval(timer);
//         }
//       }, 1000);
//       handleResendOTP();
//     }
//   };

//   return {
//     codeVerificationLoading,
//     handleVerification,
//     pin,
//     setPin,
//     index,
//     setIndex,
//     pinLength,
//     verificationMessage,
//     handleResendClick,
//     resendOTPLoading,
//     resendDisabled,
//     countdown,
//   };
// };

// export default usePinForm;
