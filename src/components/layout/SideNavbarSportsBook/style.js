// TournamentListStyle.js
import { Box, ListItem, Typography, styled } from '@mui/material';

const TournamentListWrapper = styled(Box)({
  '& .MuiList-root': {
    padding: 0,

    '& .MuiListItem-root': {
      marginBottom: '4px',
      padding: 0,

      '& .MuiListItemButton-root': {
        borderRadius: '8px',
        padding: '4px 8px',
        display: 'flex',
        alignItems: 'center',
        opacity: 1,
        transition: 'background-color 0.2s ease, color 0.2s ease',

        '&.loading': {
          opacity: 0.6,
          pointerEvents: 'none',
        },

        '& .MuiListItemAvatar-root': {
          minWidth: '32px',

          '& .MuiAvatar-root': {
            width: '16px',
            height: '16px',
          },
        },
      },
    },
  },
});

const NoTournamentsText = styled(Typography)({});

const SkeletonListItem = styled(ListItem)({
  marginBottom: '4px',
  padding: 0,

  '& .MuiListItemButton-root': {
    borderRadius: '8px',
    padding: '4px 8px',
    display: 'flex',
    alignItems: 'center',
    opacity: 0.6,
  },
});

export { TournamentListWrapper, NoTournamentsText, SkeletonListItem };
