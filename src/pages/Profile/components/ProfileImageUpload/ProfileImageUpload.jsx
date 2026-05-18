import React from 'react';
import { Box, styled } from '@mui/material';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CustomButtonIcon from '@component/Common_UI/CustomButton/CustomButtonIcon';
import PencilIcon from '@assets/icons/Pencil';
// import defaultImage from '@stock-images/profile-img.webp';
import defaultImage from '@stock-images/profilePic.png'; // New default image
import useProfileUploadHook from './hooks/useProfileUploadHook';
import ProfileImageUploadWrapper from './style';

// Properly import default image

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const ProfileImageUpload = () => {
  const { handleFileChange, imagePreview, profilePicLoader } = useProfileUploadHook();

  return (
    <ProfileImageUploadWrapper className="profile-img-upload-wrapper">
      <Box className="profile-img-upload-box">
        <CustomButtonIcon buttonType="primary" component="label" className="profile-img-upload-btn">
          <PencilIcon />
          <VisuallyHiddenInput type="file" onChange={handleFileChange} accept="image/*" />
        </CustomButtonIcon>

        <Box className="profile-img-preview-box">
          {profilePicLoader ? <ThreeDotLoader /> : <img src={imagePreview || defaultImage} alt="Profile Preview" />}
        </Box>
      </Box>
    </ProfileImageUploadWrapper>
  );
};

export default ProfileImageUpload;
