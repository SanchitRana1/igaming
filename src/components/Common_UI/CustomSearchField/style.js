import { Box, styled } from '@mui/material';

const SearchFieldWrapper = styled(Box)(({ theme }) => ({
  '&.search-field-wrapper': {
    width: '100%',

    '.custom-input-field-box': {
      marginBottom: `${theme.spacing(0)} !important`,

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
  },
}));

export default SearchFieldWrapper;
