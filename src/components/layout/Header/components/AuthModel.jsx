import React from 'react';
import { Box, Typography } from '@mui/material';
import Login from '@page/Auth/Login/Login';
import Signup from '@page/Auth/Signup/Signup';
import ForgetPassword from '@page/Auth/ForgetPassword/ForgetPassword';
import PinForm from '@page/Auth/PinModal/PinForm';
import Welcome from '@page/Auth/Welcome/Welcome';
import DepositWithdraw from '@page/DepositWithdrawModal';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
// import BrandLogo from '@stock-images/brand-logo.webp';
import BrandLogo from '@stock-images/brand-logo-white.webp';
// import BILogo from '@stock-images/bi-logo.webp';
import useAuthHooks from '../hooks/useAuthHooks';
import FiatCurrencyModal from './FiatCurrencyModal';

const AuthModel = () => {
  const { t, modalContent, openAuthPopUp, handleClose } = useAuthHooks();
  return (
    <CustomModalDialog
      onClose={handleClose}
      open={openAuthPopUp}
      fullWidth
      maxWidth={modalContent === 'Login' ? 'customModal_md' : modalContent === 'Register' ? 'customModal_md' : 'xs'}
      customModalDialog={
        modalContent === 'Login' ? 'login-modal-dialog' : modalContent === 'Register' ? 'register-modal-dialog' : ''
      }
      dialogTitleContent={
        modalContent === 'Login' ? null : modalContent === 'Register' ? null : modalContent === 'ForgotPassword' ? (
          <Typography variant="h1" className="dialog-title-text">
            {t('forgotPassword')}
          </Typography>
        ) : modalContent === 'PinForm' || modalContent === 'confirmPinForm' ? (
          <Typography variant="h1" className="dialog-title-text">
            {t('verifyAccount')}
          </Typography>
        ) : (
          <Box className="brand-logo-box">
            <img src={BrandLogo} alt="Brand Logo" />
          </Box>
        )
      }
      // dialogAuthBgImage={
      //   modalContent === 'Login' ? (
      //     <>
      //       <img src={BrandLogo} className="brand-logo" alt="Brand Logo" />
      //       <img src={BILogo} className="bi-logo" alt="BI Logo" />
      //       <Typography className="auth-img-text">
      //         {t('enjoy200PercentDepositBonus')}
      //         <br /> {t('matchUpto25000')}
      //       </Typography>
      //     </>
      //   ) : modalContent === 'Register' ? (
      //     <>
      //       <img src={BrandLogo} className="brand-logo" alt="Brand Logo" />
      //       <img src={BILogo} className="bi-logo" alt="BI Logo" />
      //       <Typography className="auth-img-text">
      //         {t('enjoy200PercentDepositBonus')}
      //         <br /> {t('matchUpto25000')}
      //       </Typography>
      //     </>
      //   ) : null
      // }
      dialogAuthBgImage={modalContent === 'Login' || modalContent === 'Register' ? true : null}
    >
      {modalContent === 'Login' && <Login />}
      {modalContent === 'Register' && <Signup />}
      {modalContent === 'ForgotPassword' && <ForgetPassword />}
      {(modalContent === 'PinForm' || modalContent === 'confirmPinForm') && <PinForm />}
      {modalContent === 'Welcome' && <Welcome handleClose={handleClose} />}
      {modalContent === 'Deposit' && <DepositWithdraw handleClose={handleClose} />}
      {modalContent === 'DisplayInFiat' && <FiatCurrencyModal handleClose={handleClose} />}
    </CustomModalDialog>
  );
};

export default AuthModel;
