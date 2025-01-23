import { Box, styled } from '@mui/material';

const MultiFactorAuthWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .heading-box': {
    '& .MuiFormControlLabel-root': {
      marginLeft: 'auto',
      marginRight: theme.spacing(0),
    },
  },
  '& .form-grp-wrap': {
    position: 'relative',
    '& .MuiFormControl-root': {
      width: '100%',
      '& .MuiInputBase-root': {
        '& .MuiInputBase-input': {
          paddingRight: theme.spacing(6.75),
        },
      },
    },
    '& .MuiButtonBase-root': {
      width: theme.spacing(5.75),
      position: 'absolute',
      top: theme.spacing(0.313),
      right: theme.spacing(0.313),
      '&:active': {
        transform: 'scale(0.95)',
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .heading-box': {
      flexDirection: 'row',
    },
  },
}));

const PreferencesWrapper = styled(Box)(({ theme }) => ({
  '& .currency-wrapper': {
    '& .fiat-heading': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing(2),
      '& .heading-text': {
        fontSize: '2rem',
        fontFamily: 'Aeonik-Bold',
      },
      '& .MuiSwitch-root': {
        // marginRight: theme.spacing(-1.5),
      },
    },
  },
  '& .MuiDivider-root': {
    margin: theme.spacing(1.5, 0),
  },
}));

export { MultiFactorAuthWrapper, PreferencesWrapper };
