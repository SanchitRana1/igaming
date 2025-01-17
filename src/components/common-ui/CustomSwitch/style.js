import styled from '@emotion/styled';
import { FormControlLabel } from '@mui/material';

// SWITCH START
const StyledCustomSwitch = styled(FormControlLabel)(({ theme }) => ({
  alignItems: 'flex-start',
  '& .MuiSwitch-root': {
    width: theme.spacing(3.75),
    height: theme.spacing(2.5),
    padding: theme.spacing(0.75),
    '& .MuiSwitch-switchBase': {
      padding: theme.spacing(0.688),
      '& .MuiSwitch-thumb': {
        width: theme.spacing(1.125),
        height: theme.spacing(1.125),
        backgroundColor: theme.palette.formInput.contrastTextMain,
        boxShadow: theme.customShadows[ 0 ],
      },
      '&.Mui-checked': {
        '& .MuiSwitch-thumb': {
          backgroundColor: theme.palette.formInput.contrastTextActive,
        },
        '& + .MuiSwitch-track': {
          backgroundColor: theme.palette.formInput.active,
          opacity: '0.25',
        },
      },
    },
    '& .MuiSwitch-track': {
      backgroundColor: theme.palette.formInput.light,
      borderRadius: theme.spacing(0.625),
      opacity: '1',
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

export default StyledCustomSwitch;
