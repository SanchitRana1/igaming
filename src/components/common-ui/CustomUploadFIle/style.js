import { Box, styled } from '@mui/material';

const CustomUploadFIleWrapper = styled(Box)(({ theme }) => ({
  '& .upload-file-wrap': {
    width: '100%',
    height: theme.spacing(14.5),
    borderRadius: theme.spacing(0.5),
    overflow: 'hidden',
    '& .upload-file-label': {
      width: '100%',
      height: '100%',
      backgroundColor: theme.palette.solidColor.solidColor_05,
      border: `2px solid ${ theme.palette.border.border_04 }`,
      borderRadius: theme.spacing(0.5),
      display: 'block',
      overflow: 'hidden',
      cursor: 'pointer',
      position: 'relative',
      transition: '300ms all',
      '& .upload-img': {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'center',
      },
      '& .overlay-text': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.875),
        lineHeight: theme.spacing(1),
        position: 'absolute',
        left: '50%',
        transform: `translate(-50%, ${ theme.spacing(-3.5) })`,
      },
      '&:hover': {
        border: `2px solid ${ theme.palette.solidColor.main }`,
      },
      '&:active': {
        transform: 'scale(0.95)',
      },
    },
  },
}));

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

export { CustomUploadFIleWrapper, VisuallyHiddenInput };
