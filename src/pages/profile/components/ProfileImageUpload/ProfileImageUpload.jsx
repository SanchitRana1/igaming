import React from 'react';
import './ProfileImageUploadStyle.scss';
import { Box, styled } from '@mui/material';
import PencilIcon from '../../../../assets/icons/Pencil';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import useProfileUploadHook from './hooks/useProfileUploadHook';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';

// Properly import default image
const defaultImage = '../../../../public/assets/images/stock-images/profile-img.webp';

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
    <Box className="profile-img-upload-box">
      <CustomButtonIcon buttonType="primary" component="label" className="profile-img-upload-btn">
        <PencilIcon />
        <VisuallyHiddenInput type="file" onChange={handleFileChange} accept="image/*" />
      </CustomButtonIcon>

      <Box className="profile-img-preview-box">
        {profilePicLoader ? <ThreeDotLoader /> : <img src={imagePreview || defaultImage} alt="Profile Preview" />}
      </Box>
    </Box>
  );
};

export default ProfileImageUpload;
