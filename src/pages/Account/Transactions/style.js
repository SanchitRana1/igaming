/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import { Box, CircularProgress, styled } from '@mui/material';

const ActivityWrapper = styled(Box)(({ theme }) => ({
  '& .heading-box': {
    '& .btn-box': {
      display: 'flex',
      gap: theme.spacing(0.5),
      marginLeft: 'auto',
    },
  },
  '& .filter-box': {
    '& .MuiGrid-container': {
      alignItems: 'center',
    },
    marginBottom: theme.spacing(2),
    '& .btn-grp': {
      '& .MuiButtonBase-root': {
        width: '100%',
      },
    },
  },
  [theme.breakpoints.down('sm')]: {
    '& .heading-box': {
      '& .btn-box': {
        width: '100%',
        justifyContent: 'space-between',
      },
    },
  },
}));

const DepositWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
}));

const SubmitLoaderWrapper = styled(CircularProgress)(({ theme }) => ({
  '&.MuiCircularProgress-root': {
    width: `${theme.spacing(1.3)} !important`,
    height: `${theme.spacing(1.3)} !important`,
    color: theme.palette.lightShade.main,
    '& svg': {
      width: `${theme.spacing(1.3)} !important`,
      height: `${theme.spacing(1.3)} !important`,
    },
  },
}));

export { ActivityWrapper, DepositWrapper, SubmitLoaderWrapper };
