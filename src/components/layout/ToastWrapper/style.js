import { Box, styled } from '@mui/material';

const ToasterWrapper = styled(Box)(({ theme }) => ({
  '.custom-toast': {
    background: `${theme.palette.cetaceanBlue.main} !important`,
    border: `1px solid !important`,
    borderLeft: `${theme.spacing(0.375)} solid !important`,
    borderColor: `${theme.palette.white.main} !important`,
    borderRadius: `${theme.spacing(0.625)} !important`,
    boxShadow: `0px 4px 12px rgba(${theme.palette.black.mainOpacity}, 0.3) !important`,
    color: `${theme.palette.white.main} !important`,
    fontSize: `${theme.spacing(0.875)} !important`,
    fontWeight: '500 !important',
    display: 'flex !important',
    alignItems: 'unset !important',
    gap: `${theme.spacing(0.625)} !important`,
    padding: `${theme.spacing(0)} !important`,

    '.Toastify__toast-body': {
      alignItems: 'unset !important',
      padding: `${theme.spacing(0)} !important`,
      margin: `${theme.spacing(0)} !important`,
    },

    '.Toastify__close-button': {
      margin: `${theme.spacing(0.5, 0.5, 0, 0)} !important`,
    },

    '& .Toastify__toast-icon': {
      width: `${theme.spacing(3.5)} !important`,
      background: `rgba(${theme.palette.white.mainOpacity}, 0.2) !important`,
      display: 'flex !important',
      justifyContent: 'center !important',
      alignItems: 'center !important',
      padding: `${theme.spacing(0.875, 1.125)} !important`,
      marginRight: `${theme.spacing(0)} !important`,

      svg: {
        width: `${theme.spacing(1.25)} !important`,
        height: `${theme.spacing(1.25)} !important`,
      },

      '& + div': {
        display: 'flex !important',
        alignItems: 'center !important',
        padding: `${theme.spacing(0.875, 1.125)} !important`,
      },
    },

    '&.custom-toast-success': {
      borderColor: `${theme.palette.success.main} !important`,

      '& .Toastify__toast-icon': {
        background: `rgba(${theme.palette.success.mainOpacity}, 0.2) !important`,

        svg: {
          fill: `${theme.palette.success.main} !important`,
        },
      },
    },

    '&.custom-toast-error': {
      borderColor: `${theme.palette.danger.main} !important`,

      '& .Toastify__toast-icon': {
        background: `rgba(${theme.palette.danger.mainOpacity}, 0.2) !important`,

        svg: {
          fill: `${theme.palette.danger.main} !important`,
        },
      },
    },

    '&.custom-toast-warning': {
      borderColor: `${theme.palette.warning.main} !important`,

      '& .Toastify__toast-icon': {
        background: `rgba(${theme.palette.warning.mainOpacity}, 0.2) !important`,

        svg: {
          fill: `${theme.palette.warning.main} !important`,
        },
      },
    },

    '&.custom-toast-info': {
      borderColor: `${theme.palette.info.main} !important`,

      '& .Toastify__toast-icon': {
        background: `rgba(${theme.palette.info.mainOpacity}, 0.2) !important`,

        svg: {
          fill: `${theme.palette.info.main} !important`,
        },
      },
    },
  },
}));

export default ToasterWrapper;
