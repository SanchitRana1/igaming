import { Box, styled } from '@mui/material';

const DividerLogoWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(1),
  margin: `${theme.spacing(1.25)} auto`,

  '.logo-img-box': {
    width: '100%',
    maxWidth: theme.spacing(5),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    img: {
      width: '100%',
      maxWidth: '100%',
      height: 'auto',
    },
  },

  '.MuiDivider-root': {
    border: `1px solid ${theme.palette.policeBlue.main}`,
    flexGrow: 1,
  },
}));

export default DividerLogoWrapper;
