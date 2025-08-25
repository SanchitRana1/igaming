import { Box, styled } from '@mui/material';

const MultiFactorAuthWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',

  '.custom-input-field-box': {
    '.custom-switch-field': {
      alignItems: 'flex-start !important',
      gap: theme.spacing(0.5),
      margin: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('sm')]: {},
}));

export default MultiFactorAuthWrapper;
