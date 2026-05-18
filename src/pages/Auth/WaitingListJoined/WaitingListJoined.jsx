import React from 'react';
import { Box, Divider, InputAdornment, Typography } from '@mui/material';
import { setOpenAuthPopup, logoutStart } from '@reduxSaga/auth/auth.redux';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CopyIcon from '../../../assets/icons/Copy';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import waitingListJoinedTextContent from './constant';
import AuthFormWrapper from '../style';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import useSignupHook from '../Signup/hooks/useSignupHook';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';
import { openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import config from '../../../config/app.config';
import DividerLogo from '../../../components/Common_UI/DividerLogo';

const WaitingListJoined = ({ userData, waitlistUserDetails, waitlistUserDetailsLoading }) => {
  setOpenAuthPopup(false);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { t } = useTranslation();
  const { welcomeSocialContent } = waitingListJoinedTextContent;
  const { changeModal } = useSignupHook();
  const dispatch = useDispatch();
  const logoutFunc = () => {
    changeModal('Register');
    dispatch(logoutStart({ noMsg: true }));
  };

  const { waitlistCount } = config;
  // TotalRegisteredUsers
  // YourReferrals

  const generateReferralLink = () => {
    const currentDomain = window.location.origin;

    if (!isLoggedIn || !userData || !waitlistUserDetails) {
      return `${currentDomain}?r=${t('yourReferralCode')}`;
    }

    const username = waitlistUserDetails?.affiliateCode || userData?.userName;

    return `${currentDomain}?r=${username}`;
  };

  const handleCopyLink = () => {
    const referralLink = generateReferralLink();
    navigator.clipboard.writeText(referralLink);
    openSuccessToaster({ message: 'Referral Link Copied' });
  };

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box waiting-list-joined-box">
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            {t('WaitlistJoined')}
          </Typography>
          <Typography variant="h6" className="sub-heading-text">
            {t('WaitlistLimitedAccess')}
          </Typography>
        </Box>

        <Box className="waiting-list-numbers-wrap">
          <Box className="waiting-list-numbers-box">
            {!waitlistUserDetails || waitlistUserDetailsLoading ? (
              <ThreeDotLoader />
            ) : (
              <Typography variant="h5" className="number-text">
                #{' '}
                {waitlistUserDetails
                  ? Number(+waitlistCount + Number(waitlistUserDetails?.waitlistPosition ?? 0))
                  : '192'}
              </Typography>
            )}
            <Typography variant="h6" className="number-name-text">
              {t('WaitlistPosition')}
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box className="waiting-list-numbers-box">
            {!waitlistUserDetails || waitlistUserDetailsLoading ? (
              <ThreeDotLoader />
            ) : (
              <Typography variant="h5" className="number-text">
                # {waitlistUserDetails ? Number(+waitlistCount + Number(waitlistUserDetails?.totalUsers ?? 0)) : '9182'}
              </Typography>
            )}
            <Typography variant="h6" className="number-name-text">
              {t('TotalRegisteredUsers')}
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box className="waiting-list-numbers-box">
            {!waitlistUserDetails || waitlistUserDetailsLoading ? (
              <ThreeDotLoader />
            ) : (
              <Typography variant="h5" className="number-text">
                {waitlistUserDetails ? waitlistUserDetails?.totalReferrals : '0'}
              </Typography>
            )}
            <Typography variant="h6" className="number-name-text">
              {t('YourReferrals')}
            </Typography>
          </Box>
        </Box>
        <DividerLogo />
        <Box sx={{ mt: 2, width: '100%' }}>
          {!waitlistUserDetails || waitlistUserDetailsLoading ? (
            <ThreeDotLoader />
          ) : (
            <CustomTextField
              inputType="textField"
              inputLabel={t('referralLink')}
              placeholder={t('referralLink')}
              value={generateReferralLink()}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CustomButtonIcon onClick={handleCopyLink}>
                      <CopyIcon />
                    </CustomButtonIcon>
                  </InputAdornment>
                ),
              }}
            />
          )}
          <Box className="heading-box">
            <Typography variant="h6" className="referral-sub-heading-text">
              {t('BoostRewards')}
            </Typography>
          </Box>
        </Box>

        <Box className="waiting-list-social-box">
          {welcomeSocialContent.map((social, idx) => (
            <CustomButtonIcon
              key={social.href || idx}
              component="a"
              href={social.href}
              target={social.external ? '_blank' : '_self'}
              rel={social.external ? 'noopener noreferrer' : ''}
            >
              {social.socialIcon}
            </CustomButtonIcon>
          ))}
        </Box>

        <Box className="waiting-list-social-box">
          <CustomButton key="logout" onClick={logoutFunc} buttonType="danger">
            {t('logout')}
          </CustomButton>
        </Box>
      </Box>
    </AuthFormWrapper>
  );
};

export default WaitingListJoined;
