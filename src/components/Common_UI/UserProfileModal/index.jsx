import React, { useEffect, useState } from 'react';
import { Avatar, Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
// import ProfileImg from '@stock-images/profile-img.webp';
// import ProfilePic from '@stock-images/profilePic.png';
// import LevelImg from '@stock-images/star.webp';
import { useDispatch, useSelector } from 'react-redux';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import dayjs from 'dayjs';
import profileImg from '@stock-images/profilePic.png';
import { useTranslation } from 'react-i18next';
import CustomModalDialog from '../CustomModalDialog/CustomModalDialog';
import CustomButton from '../CustomButton/CustomButton';
import EyeHideIcon from '../../../assets/icons/Eye-Hide';
import DollarCircleIcon from '../../../assets/icons/Dollar-Circle';
import UserProfileModalWrapper from './style';
import { fetchBetPlayerInfoStart } from '../../../redux-saga/user/user.redux';
import { formatCurrencyWithComma } from '../../../helpers/helper';
import TipTabContent from '../../Common_Sections/DepositModalSection/components/TipTabContent';

const UserProfileModal = ({ open, onClose, userId }) => {
  const dispatch = useDispatch();
  const { betPlayerInfoLoading, betPlayerInfo } = useSelector((state) => state?.user);
  const [showTipTab, setShowTipTab] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (userId) {
      dispatch(fetchBetPlayerInfoStart(userId));
    }
  }, [userId]);

  return (
    <CustomModalDialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent={
        <Box className="brand-logo-box">
          <img src={BrandLogo} alt="Brand Logo" />
        </Box>
      }
      customModalDialog="user-profile-modal-dialog"
    >
      <UserProfileModalWrapper>
        {betPlayerInfoLoading ? (
          <ThreeDotLoader />
        ) : (
          <>
            <Box className="user-profile-wrap">
              <Box className="user-profile-box">
                <Avatar src={betPlayerInfo?.profileImage || profileImg} />

                <Box className="text-box">
                  <Typography variant="h6" className="username-text">
                    {betPlayerInfo?.userName}
                  </Typography>
                  <Typography component="span" className="level-text">
                    <img src={betPlayerInfo?.vipImageUrl} alt="Level" />
                    {betPlayerInfo?.vipRankName}
                  </Typography>
                </Box>
              </Box>

              <Box className="btn-box">
                <CustomButton
                  buttonType="primary"
                  startIcon={<DollarCircleIcon />}
                  onClick={() => setShowTipTab((prev) => !prev)}
                >
                  {t('tip')}
                </CustomButton>
                <CustomButton buttonType="tertiary" startIcon={<EyeHideIcon />} onClick={onClose}>
                  {t('ignore')}
                </CustomButton>
              </Box>
            </Box>

            {showTipTab ? (
              <>
                <br />
                <TipTabContent handleClose={onClose} />
              </>
            ) : (
              <Box className="user-profile-statistics-box">
                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('joinDate')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {dayjs(betPlayerInfo?.createdAt).format('YYYY-MM-DD HH:mm')}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('totalBets')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {betPlayerInfo?.totalBets}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('totalWagered')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {formatCurrencyWithComma(Number(betPlayerInfo?.totalWager).toFixed(2))}
                  </Typography>
                </Box>
              </Box>
            )}
          </>
        )}
      </UserProfileModalWrapper>
    </CustomModalDialog>
  );
};

export default UserProfileModal;
