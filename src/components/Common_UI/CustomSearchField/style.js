import { Box, styled } from '@mui/material';

const SearchFieldWrapper = styled(Box)(({ theme }) => ({
  ".custom-input-field-box": {
    marginBottom: theme.spacing(0),

    ".MuiFormControl-root": {
      ".MuiInputBase-root": {
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(1.25),

        ".MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.tertiary.main,
        }
      }
    }    
  }
}));

export default SearchFieldWrapper;
