import { Box, styled } from '@mui/material';

const PromotionTabContentWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),

  [theme.breakpoints.down('lg')]: {},

  [theme.breakpoints.down('md')]: {},

  [theme.breakpoints.down('sm')]: {},
}));

export default PromotionTabContentWrapper;
