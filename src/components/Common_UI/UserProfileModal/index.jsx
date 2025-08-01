import React from 'react';
import { Avatar, Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import ProfileImg from '@stock-images/profile-img.webp';
import LevelImg from '@stock-images/star.webp';
import CustomModalDialog from '../CustomModalDialog/CustomModalDialog';
import CustomButton from '../CustomButton/CustomButton';
import EyeHideIcon from '../../../assets/icons/Eye-Hide';
import DollarCircleIcon from '../../../assets/icons/Dollar-Circle';
import UserProfileModalWrapper from './style';

const UserProfileModal = ({ open, onClose, user }) => {
  console.log();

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
            <Avatar src={ProfileImg || ''} />

            <Box className="text-box">
              <Typography variant="h6" className="username-text">
                {user?.userName}
              </Typography>
              <Typography component="span" className="level-text">
                <img src={LevelImg} alt="Level" />
                Gold 1
              </Typography>
            </Box>
          </Box>

          <Box className="btn-box">
            <CustomButton buttonType="primary" startIcon={<DollarCircleIcon />}>
              Tip
            </CustomButton>
            <CustomButton buttonType="tertiary" startIcon={<EyeHideIcon />}>
              Ignore
            </CustomButton>
          </Box>
        </Box>

        <Box className="user-profile-statistics-box">
          <Box className="text-box">
            <Typography component="span" className="label-text">
              Join date
            </Typography>
            <Typography variant="h6" className="text">
              3.28.2025
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              Total bets
            </Typography>
            <Typography variant="h6" className="text">
              358615
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              Total wagered
            </Typography>
            <Typography variant="h6" className="text">
              $156,669.98
            </Typography>
          </Box>
        </Box>
      </UserProfileModalWrapper>
    </CustomModalDialog>
  );
};

export default UserProfileModal;
