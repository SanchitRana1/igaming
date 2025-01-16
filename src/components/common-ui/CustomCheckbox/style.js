import styled from '@emotion/styled';
import { FormControlLabel } from '@mui/material';

// CHECKBOX START
const StyledCustomCheckbox = styled(FormControlLabel)(({ theme, error }) => ({
  alignItems: 'flex-start',
  '& .MuiCheckbox-root': {
    padding: theme.spacing(0.5),
    '& svg': {
      fill: error === 'true' ? theme.palette.danger.main : theme.palette.typographyText.textLight,
    },
    '&.Mui-checked': {
      '& svg': {
        fill: theme.palette.typographyText.textActive,
      },
    },
  },
  '& .MuiFormControlLabel-label': {
    fontFamily: 'Aeonik-Regular',
    color: theme.palette.typographyText.textLight,
    fontSize: theme.spacing(0.875),
    fontWeight: '500',
    lineHeight: theme.spacing(1.25),
    marginTop: theme.spacing(0.75),
    '& .MuiTypography-button, & a': {
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(0.875),
      fontWeight: '500',
      lineHeight: theme.spacing(1.05),
      textTransform: 'none',
      cursor: 'pointer',
      transition: '300ms all',
      '&:hover': {
        color: theme.palette.typographyText.textActive,
      },
    },
  },
}));

export default StyledCustomCheckbox;
