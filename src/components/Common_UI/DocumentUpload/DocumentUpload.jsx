import React from 'react';
import { Box, InputLabel, styled, Typography } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';
import CloudUploadIcon from '../../../assets/icons/Cloud-Upload';
import DocumentUploadWrapper from './style';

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

const DocumentUpload = ({
  onFilesSelected,
  id,
  inputLabel,
  btnText,
  required,
  helperText,
  errorText,
  helperTextClass,
  errorTextClass,
  classInputLabelText,
}) => {
  const [previews, setPreviews] = React.useState([]);
  const [isUploaded, setIsUploaded] = React.useState(false);

  const handleFileChange = (event) => {
    const files = event.target.files;
    const fileArray = Array.from(files);

    const previewsArray = fileArray.map((file) => URL.createObjectURL(file));
    setPreviews(previewsArray);

    // Set isUploaded to true when files are uploaded
    if (fileArray.length > 0) {
      setIsUploaded(true);
    }

    if (onFilesSelected) {
      onFilesSelected(fileArray);
    }
  };

  const requireString = '*';

  return (
    <DocumentUploadWrapper className="document-upload-wrapper">
      <Box className="document-upload-wrap">
        {inputLabel && (
          <InputLabel htmlFor={id} className={`input-label-text ${classInputLabelText}`}>
            {inputLabel}
            {required && (
              <Typography component="span" className="required-text">
                {requireString}
              </Typography>
            )}
          </InputLabel>
        )}

        <Box className="document-upload-box">
          <CustomButton
            buttonType="primary"
            component="label"
            className={`document-upload-btn ${isUploaded ? 'hidden-opacity' : ''}`}
          >
            <Box className="icon-box">
              <CloudUploadIcon />
            </Box>
            <Typography component="span" className="text">
              {btnText}
            </Typography>
            <VisuallyHiddenInput type="file" onChange={handleFileChange} multiple accept="image/*" />
          </CustomButton>

          <Box className="document-preview-box">
            {previews.map((src, index) => (
              <img key={src} src={src} alt={`preview-${index}`} />
            ))}
          </Box>
        </Box>

        {helperText && (
          <Typography component="span" className={`helper-text ${helperTextClass}`}>
            {helperText}
          </Typography>
        )}
        {errorText && (
          <Typography component="span" className={`error-text ${errorTextClass}`}>
            {errorText}
          </Typography>
        )}
      </Box>
    </DocumentUploadWrapper>
  );
};

export default DocumentUpload;
