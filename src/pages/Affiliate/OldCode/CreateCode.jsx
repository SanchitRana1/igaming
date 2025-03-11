// /* eslint-disable template-curly-spacing */
// /* eslint-disable array-bracket-spacing */
// import React, { useEffect, useState } from 'react';
// import { Box, Typography } from '@mui/material';
// import { useDispatch, useSelector } from 'react-redux';
// import { t } from 'i18next';
// import { CustomTextField } from '../../components/common-ui/CustomFormInputs/CustomFormInputs';
// import { CustomSkewMainButton } from '../../components/common-ui/CustomButtons/CustomButton';
// import { createNewCodeStart } from '../../redux-saga/affiliate/affiliate.redux';

// const CreateCode = ({ affiliateStatus, handleChange }) => {
//   const dispatch = useDispatch();
//   const [code, setCode] = useState('');
//   const [codeError, setCodeError] = useState('');
//   const { createCodeLoading, createCodeSuccess } = useSelector((state) => state.affiliate);

//   useEffect(() => {
//     if (createCodeSuccess) {
//       setCode('');
//       setCodeError('');
//     }
//   }, [createCodeSuccess]);

//   const handleUserInputChange = (e) => {
//     const { value } = e.target;
//     if (!/^[a-zA-Z0-9]+$/.test(value)) {
//       setCodeError(t('COMMON.ONLY_ALPHANUMERIC_ERROR'));
//     } else if (value && value.includes(' ')) {
//       setCodeError(t('COMMON.SPACES_NOT_ALLOWED'));
//     } else if (value?.length > 0 && value?.length < 6) {
//       setCodeError(t('AFFILIATE.AFFILIATE_CODE_MIN_LENGTH_ERRROR'));
//     } else if (value?.length > 20) {
//       setCodeError(t('AFFILIATE.AFFILIATE_CODE_MAX_LENGTH_ERRROR'));
//     } else {
//       setCodeError('');
//     }
//     setCode(value);
//   };

//   const handleCreate = (event) => {
//     event.preventDefault();
//     // if (code?.length) {
//     if (!codeError?.length) {
//       dispatch(
//         createNewCodeStart({
//           code,
//         })
//       );
//       handleChange({}, 0);
//     }
//     // }
//     // else {
//     //   setCodeError(t('COMMON.REQUIRED'));
//     // }
//   };

//   return (
//     <Box className="refer-code-wrap">
//       <Box className="text-box">
//         <Typography variant="subtitle1" className="subtitle-text">
//           {t('AFFILIATE.AFFILIATE_PROGRAM')}
//         </Typography>
//         <Typography variant="h1" className="title-text">
//           {t('AFFILIATE.REFER_AND_EARN_COMMISSION')}
//         </Typography>
//       </Box>
//       <Box className="form-grp-wrap" component="form">
//         <CustomTextField
//           disabled={createCodeLoading || !affiliateStatus}
//           fullWidth
//           type="text"
//           id="code"
//           name="code"
//           value={code}
//           onChange={handleUserInputChange}
//           placeholder={t('AFFILIATE.CREATE_AFFILIATE')}
//           style={{ cursor: !affiliateStatus ? 'not-allowed' : 'pointer' }}
//         />
//         <CustomSkewMainButton disabled={createCodeLoading || !affiliateStatus} onClick={handleCreate} type="submit">
//           {t('AFFILIATE.CREATE')}
//         </CustomSkewMainButton>
//       </Box>
//       <span style={{ color: '#E62D2D' }}>{!affiliateStatus ? t('AFFILIATE.AFFILIATE_DISABLED') : codeError}</span>
//     </Box>
//   );
// };

// export default CreateCode;
