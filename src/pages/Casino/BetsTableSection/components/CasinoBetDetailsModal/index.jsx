import React from 'react';
import { Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import Decimal from 'decimal.js-light';
// import ProfileImg from '@stock-images/profile-img.webp';
// import LevelImg from '@stock-images/star.webp';
// import CustomModalDialog from '../CustomModalDialog/CustomModalDialog';
import dayjs from 'dayjs';
import CustomModalDialog from '../../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
// import CustomButton from '../CustomButton/CustomButton';
// import EyeHideIcon from '../../../assets/icons/Eye-Hide';
// import DollarCircleIcon from '../../../assets/icons/Dollar-Circle';
import UserProfileModalWrapper from './style';
// import CustomButton from '../../../../../components/Common_UI/CustomButton/CustomButton';
// import EyeHideIcon from '../../../../../assets/icons/Eye-Hide';
// import DollarCircleIcon from '../../../../../assets/icons/Dollar-Circle';

const UserProfileModal = ({ open, onClose, bet }) => {
  const betIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('bet'));
  const betObj = betIndex !== -1 ? bet?.betInfo?.[betIndex] || null : null;
  const winIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('win'));
  const winObj = winIndex !== -1 ? bet?.betInfo?.[winIndex] || null : null;
  const multiplierVal = winObj
    ? new Decimal(Number(winObj?.amount || 0)).dividedBy(Number(betObj?.amount || 1)).toFixed(2)
    : 0;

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
        <Box className="user-profile-wrap">
          <Box className="user-profile-box">
            {/* <Avatar src={ProfileImg || ''} /> */}

            <Box className="text-box">
              <Typography variant="h6" className="username-text">
                Placed by:
                <Typography className="image-chip">
                  <img src={bet?.vipImageUrl} alt="Level" />
                  {bet?.username || 'Rank999'}
                </Typography>
              </Typography>
            </Box>
          </Box>

          <Box className="text-box">
            <Typography variant="h6" className="username-text">
              {dayjs(betObj?.createdAt).format('YYYY-MM-DD HH:mm')}
            </Typography>
          </Box>
        </Box>

        <Box className="user-profile-statistics-box">
          <Box className="text-box">
            <Typography component="span" className="label-text">
              Bet
            </Typography>
            <Typography variant="h6" className="text">
              <img src={betObj?.currencySymbol} alt="" />
              {betObj?.amount}
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              Multiplier
            </Typography>
            <Typography variant="h6" className="text">
              {multiplierVal}x
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              Payout
            </Typography>
            <Typography variant="h6" className="text">
              <img src={winObj?.currencySymbol} alt="" />
              {winObj?.amount}
            </Typography>
          </Box>
        </Box>
      </UserProfileModalWrapper>
    </CustomModalDialog>
  );
};

export default UserProfileModal;
