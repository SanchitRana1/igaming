import React from 'react';
import './ProfileImageUploadStyle.scss';
import { Box, styled } from '@mui/material';
import PencilIcon from '../../../assets/icons/Pencil';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';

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

const defaultImage = '../../../../public/assets/images/stock-images/profile-img.webp';

const ProfileImageUpload = ({ onFilesSelected }) => {
  const [previews, setPreviews] = React.useState([]);

  const handleFileChange = (event) => {
    const files = event.target.files;
    const fileArray = Array.from(files);

    const previewsArray = fileArray.map((file) => URL.createObjectURL(file));
    setPreviews(previewsArray);

    if (onFilesSelected) {
      onFilesSelected(fileArray);
    }
  };

  return (
    <Box className="profile-img-upload-box">
      <CustomButtonIcon buttonType="primary" component="label" className="profile-img-upload-btn">
        <PencilIcon />
        <VisuallyHiddenInput type="file" onChange={handleFileChange} multiple accept="image/*" />
      </CustomButtonIcon>

      <Box className="profile-img-preview-box">
        {(previews.length === 0 ? [defaultImage] : previews).map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`preview-${index}`}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ProfileImageUpload;
