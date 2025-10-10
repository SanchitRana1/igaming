import React from 'react';
import { Box, Divider, InputAdornment, Typography } from '@mui/material';
import { setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CopyIcon from '../../../assets/icons/Copy';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import waitingListJoinedTextContent from './constant';
import AuthFormWrapper from '../style';

const WaitingListJoined = () => {
  setOpenAuthPopup(false);
  const { welcomeSocialContent } = waitingListJoinedTextContent;

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box waiting-list-joined-box">
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            You’ve joined our Waitlist”
          </Typography>
          <Typography variant="h6" className="sub-heading-text">
            Thanks for joining our Limited Access waitlist
          </Typography>
        </Box>

        <Box className="waiting-list-numbers-wrap">
          <Box className="waiting-list-numbers-box">
            <Typography variant="h5" className="number-text">
              #49,132
            </Typography>
            <Typography variant="h6" className="number-name-text">
              Waitlist Position
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box className="waiting-list-numbers-box">
            <Typography variant="h5" className="number-text">
              65,799
            </Typography>
            <Typography variant="h6" className="number-name-text">
              Total Registered Users
            </Typography>
          </Box>
        </Box>

        <CustomTextField
          inputType="textField"
          inputLabel="Referral Link"
          placeholder="Enter amount"
          value="asncn58sddnlc==-0s090i3iru8 nw,"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <CustomButtonIcon>
                  <CopyIcon />
                </CustomButtonIcon>
              </InputAdornment>
            ),
          }}
        />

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
      </Box>
    </AuthFormWrapper>
  );
};

export default WaitingListJoined;
