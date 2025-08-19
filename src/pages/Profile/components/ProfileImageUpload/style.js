import { Box, styled } from '@mui/material';

const ProfileImageUploadWrapper = styled(Box)(({ theme }) => ({
  '.profile-img-upload-box': {
    width: '100%',
    maxWidth: 'fit-content',
    position: 'relative',

    '.profile-img-upload-btn': {
      width: `${theme.spacing(1.375)} !important`,
      minWidth: `${theme.spacing(1.375)} !important`,
      height: `${theme.spacing(1.375)} !important`,
      padding: `${theme.spacing(0.25)} !important`,
      position: 'absolute !important',
      right: theme.spacing(0.25),
      bottom: theme.spacing(0.25),

      svg: {
        width: `${theme.spacing(0.625)} !important`,
        height: `${theme.spacing(0.625)} !important`,
      },
    },

    '.profile-img-preview-box': {
      width: '100%',
      minWidth: theme.spacing(5.625),
      maxWidth: theme.spacing(5.625),
      border: `2px solid ${theme.palette.primary.main}`,
      borderRadius: '100%',
      aspectRatio: '1/1',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',

      img: {
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        objectFit: 'cover',
        objectPosition: 'center',
      },
    },
  },
}));

export default ProfileImageUploadWrapper;
