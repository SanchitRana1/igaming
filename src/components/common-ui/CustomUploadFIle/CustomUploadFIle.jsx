import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { CustomUploadFIleWrapper, VisuallyHiddenInput } from './style';

const CustomUploadFIle = ({ overlaytext }) => {
  const [ image, setImage ] = useState('/assets/images/stock-images/profile-placeholder.svg');
  const handleImageChange = (event) => {
    const file = event.target.files[ 0 ];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  return (
    <CustomUploadFIleWrapper>
      <Box className="upload-file-wrap">
        <Box className="upload-file-label" component="label">
          <VisuallyHiddenInput type="file" accept="image/*" onChange={handleImageChange} />
          {image && <img src={image} className="upload-img" alt="Profile" />}
          {image === '/assets/images/stock-images/profile-placeholder.svg' && (
            <Typography className="overlay-text">{overlaytext}</Typography>
          )}
        </Box>
      </Box>
    </CustomUploadFIleWrapper>
  );
};

export default CustomUploadFIle;
