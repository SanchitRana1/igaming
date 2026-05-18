import { Box, styled } from '@mui/material';

const CurrencyDropdownWrapper = styled(Box)(({ theme }) => ({
  '.dropdown-btn:not(.text-btn)': {
    width: '100% !important',
    backgroundColor: `${theme.palette.tertiary.main} !important`,
    borderRadius: `${theme.spacing(0.25)} !important`,
    color: `${theme.palette.white.main} !important`,
    fontSize: `${theme.spacing(0.875)} !important`,
    fontWeight: '400 !important',
    lineHeight: '1.4 !important',
    justifyContent: 'flex-start !important',
    gap: `${theme.spacing(0.5)} !important`,
    padding: `${theme.spacing(0.5, 0.75)} !important`,

    '.btn-inner-box': {
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      overflow: 'hidden',
    },

    img: {
      width: theme.spacing(1.125),
      minWidth: theme.spacing(1.125),
      height: theme.spacing(1.125),
      objectFit: 'contain',
      objectPosition: 'center',
    },

    '.btn-text, .MuiTypography-root': {
      minWidth: 'unset !important',
      height: 'unset !important',
      color: `${theme.palette.white.main} !important`,
      fontSize: `${theme.spacing(0.875)} !important`,
      fontWeight: '400 !important',
      lineHeight: '1.4 !important',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      overflow: 'hidden',
      padding: `${theme.spacing(0)} !important`,
    },

    '.MuiButton-endIcon': {
      marginLeft: 'auto !important',

      '.dropdown-icon': {
        width: `${theme.spacing(0.5)} !important`,
        height: `${theme.spacing(0.5)} !important`,
        fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      },
    },

    '&:hover:not(:disabled)': {
      backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25) !important`,
      borderColor: `${theme.palette.primary.main} !important`,
      transform: 'scale(1) !important',
    },

    '&.active:not(:disabled)': {
      backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25) !important`,
      borderColor: `${theme.palette.secondary.main} !important`,
      transform: 'scale(1) !important',
    },
  },
}));

export default CurrencyDropdownWrapper;
