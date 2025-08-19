import { Box, styled } from '@mui/material';

const DocumentUploadWrapper = styled(Box)(({ theme }) => ({
  '.document-upload-wrap': {
    marginBottom: theme.spacing(1.5),

    '.document-upload-box': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      border: `2px dashed ${theme.palette.blueYonder.main}`,
      borderRadius: theme.spacing(0.5),
      aspectRatio: '266/111',
      position: 'relative',

      '.document-upload-btn': {
        width: '100% !important',
        height: '100% !important',
        backgroundColor: 'transparent !important',
        borderRadius: 'inherit !important',
        display: 'flex !important',
        justifyContent: 'center !important',
        alignItems: 'center !important',
        flexDirection: 'column !important',
        gap: `${theme.spacing(0.75)} !important`,

        '.icon-box': {
          width: '100%',
          maxWidth: theme.spacing(6.75),
          backgroundColor: theme.palette.primary.main,
          borderRadius: '20%',
          aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          svg: {
            width: '100%',
            maxWidth: theme.spacing(3.75),
            height: '100%',
            maxHeight: theme.spacing(3.75),
          },
        },

        '&:hover:not(:disabled)': {
          transform: 'scale(1) !important',
        },

        '&:active:not(:disabled)': {
          transform: 'scale(1) !important',
        },

        '&.hidden-opacity': {
          opacity: '0 !important',
        },
      },

      '.document-preview-box': {
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        pointerEvents: 'none',
        position: 'absolute',
        inset: 0,

        img: {
          width: '100%',
          height: '100%',
          borderRadius: 'inherit',
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },
    },

    '.input-label-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.25),

      '.required-text': {
        color: theme.palette.danger.main,
        fontSize: '120%',
        fontWeight: 700,
        lineHeight: 1,
        marginLeft: theme.spacing(0.25),
      },
    },

    '.helper-text': {
      color: theme.palette.coolGrey.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 400,
      lineHeight: 1.4,
      display: 'block',
      marginTop: theme.spacing(0.25),
    },

    '.error-text': {
      color: theme.palette.danger.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 400,
      lineHeight: 1.4,
      display: 'block',
      marginTop: theme.spacing(0.25),
    },
  },
}));

export default DocumentUploadWrapper;
