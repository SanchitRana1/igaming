import { Box, styled } from '@mui/material';

const ClaimedBonusesTooltipWrapper = styled(Box)(({ theme }) => ({
  '&.claimed-bonuses-tooltip-wrapper': {
    minWidth: theme.spacing(12),

    '.title-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1),
      fontWeight: 600,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.5),
    },

    '.list-items': {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.25),
      paddingLeft: theme.spacing(1.125),

      '.list-text': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        display: 'list-item',
        listStyleType: 'disc',
      },
    },
  },
}));

export default ClaimedBonusesTooltipWrapper;
