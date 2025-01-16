import { Box, styled } from '@mui/material';

const NoDataFoundWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.solidColor.light,
  border: `1px solid ${ theme.palette.border.light }`,
  borderRadius: theme.spacing(0.438),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(1),
  overflow: 'hidden',
  padding: theme.spacing(0.75, 1),
  margin: theme.spacing(1, 0),
  '& .MuiTypography-root': {
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(1),
    fontWeight: '700',
    whiteSpace: 'nowrap',
    textAlign: 'center',
  },
  '& .MuiDivider-root': {
    width: '100%',
    borderColor: theme.palette.border.light,
  },
}));

export default NoDataFoundWrapper;
