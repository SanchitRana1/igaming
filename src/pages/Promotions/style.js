import { Box, styled } from '@mui/material';

const PromotionsWrapper = styled(Box)(({ theme }) => ({
  '.promotions-page-wrap': {
    margin: theme.spacing(0),

    '.promotions-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.promotions-wrap': {

      }
    }
  }
}));

export default PromotionsWrapper;
