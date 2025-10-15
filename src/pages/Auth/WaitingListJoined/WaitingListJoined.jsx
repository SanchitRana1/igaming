import React from 'react';
import { Box, CircularProgress, Divider, InputAdornment, Typography } from '@mui/material';
import { setOpenAuthPopup, logoutStart } from '@reduxSaga/auth/auth.redux';
import { useDispatch } from 'react-redux';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CopyIcon from '../../../assets/icons/Copy';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import waitingListJoinedTextContent from './constant';
import AuthFormWrapper from '../style';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import useSignupHook from '../Signup/hooks/useSignupHook';

const WaitingListJoined = ({ waitlistUserDetails, waitlistUserDetailsLoading }) => {
  setOpenAuthPopup(false);
  const { welcomeSocialContent } = waitingListJoinedTextContent;
  const { changeModal } = useSignupHook();
  const dispatch = useDispatch();
  const logoutFunc = () => {
    changeModal('Register');
    dispatch(logoutStart({ noMsg: true }));
  };
  return (
    <AuthFormWrapper>
      <Box className="auth-form-box waiting-list-joined-box">
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            You’ve joined our Waitlist
          </Typography>
          <Typography variant="h6" className="sub-heading-text">
            Thanks for joining our Limited Access waitlist
          </Typography>
        </Box>

        <Box className="waiting-list-numbers-wrap">
          <Box className="waiting-list-numbers-box">
            {waitlistUserDetailsLoading ? (
              <CircularProgress />
            ) : (
              <Typography variant="h5" className="number-text">
                # {waitlistUserDetails ? waitlistUserDetails?.waitlistPosition : '192'}
              </Typography>
            )}
            <Typography variant="h6" className="number-name-text">
              Waitlist Position
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box className="waiting-list-numbers-box">
            {waitlistUserDetailsLoading ? (
              <CircularProgress />
            ) : (
              <Typography variant="h5" className="number-text">
                {waitlistUserDetails ? waitlistUserDetails?.totalUsers : 9182}
              </Typography>
            )}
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

        <CustomButton
          key="logout"
          onClick={logoutFunc}
          buttonType="primary"
          // component=
          // href={}
          // target={social.external ? '_blank' : '_self'}
          // rel={social.external ? 'noopener noreferrer' : ''}
        >
          Logout
        </CustomButton>
        {/* <CustomButton
          buttonType={buttonType}
          onClick={handleOpen}
          onBlur={onBlur}
          startIcon={startIcon}
          endIcon={open ? <CaretUpIcon className="dropdown-icon" /> : <CaretDownIcon className="dropdown-icon" />}
          disableRipple
          className={`dropdown-btn ${open ? 'active' : ''} `}
        >
          <Box className="btn-inner-box">
            {selectedItem?.icon && <img src={selectedItem?.icon} alt={selectedItem?.label || ''} />}
            {showSelectedText ? selectedItem?.label || btnText : btnText}
          </Box>
        </CustomButton> */}
      </Box>
    </AuthFormWrapper>
  );
};

export default WaitingListJoined;
