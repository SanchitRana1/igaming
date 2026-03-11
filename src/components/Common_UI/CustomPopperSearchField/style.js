import { Box, styled } from '@mui/material';

const PopperSearchFieldWrapper = styled(Box)(({ theme }) => ({
  '&.popper-search-field-wrapper': {
    position: 'relative',

    '.custom-input-field-box': {
      marginBottom: `${theme.spacing(0)} !important`,
      position: 'relative',

      '.MuiFormControl-root': {
        '.MuiInputBase-root': {
          backgroundColor: `${theme.palette.oxfordBlue.main} !important`,
          borderRadius: `${theme.spacing(1.25)} !important`,

          '.MuiOutlinedInput-notchedOutline': {
            borderColor: `${theme.palette.tertiary.main} !important`,
          },
        },
      },
    },

    '.popper-search-wrap': {
      width: '100%',
      zIndex: 10000,
      paddingTop: theme.spacing(0.5),
      position: 'absolute',

      '.popper-search-box': {
        width: '100%',
        maxHeight: '56dvh',
        backgroundColor: theme.palette.oxfordBlue.main,
        border: `1px solid ${theme.palette.tertiary.main}`,
        borderRadius: theme.spacing(0.75),
        overflowY: 'auto',
        padding: theme.spacing(1),
      },
    },

    '.popper-search-backdrop': {
      width: '100%',
      height: '100dvh',
      backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.75)`,
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
    },
  },
}));

export default PopperSearchFieldWrapper;
