import { Box, styled } from '@mui/material';

const ClaimFormWrapper = styled(Box)(({ theme }) => ({
  '& .MuiList-root': {
    width: '100%',
    maxHeight: 'unset',
    listStyleType: 'decimal',
    paddingLeft: theme.spacing(2),
    '& .MuiListItem-root': {
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.textLight,
      fontSize: theme.spacing(1),
      lineHeight: theme.spacing(1.25),
      display: 'list-item',
      padding: theme.spacing(0.25, 0),
      margin: theme.spacing(0),
    },
  },
  '& .converted-amount': {
    float: 'right',
    fontSize: theme.spacing(0.95),
    color: theme.palette.lightShade.light_03,
    marginBottom: theme.spacing(0.3),
  },
}));

export default ClaimFormWrapper;
