import { Box, styled } from '@mui/material';

const UserProfileModalWrapper = styled(Box)(({ theme }) => ({
  '.user-profile-wrap': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1),

    '.user-profile-box': {
      flexGrow: '1',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.75),

      '.MuiAvatar-root': {
        width: theme.spacing(4.375),
        height: theme.spacing(4.375),
        backgroundColor: theme.palette.secondary.main,
      },
      '.text-box': {
        '.username-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 700,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          marginBottom: theme.spacing(0.25),

          'svg, img': {
            width: theme.spacing(1.5),
            height: theme.spacing(1.5),
          },

          svg: {
            fill: theme.palette.white.main,
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
        '.image-chip': {
          backgroundColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.2)`,
          padding: `${theme.spacing(0.5)} ${theme.spacing(0.8)}`,
          borderRadius: theme.spacing(0.4),
          display: 'flex',
          gap: theme.spacing(0.4),
          alignItems: 'center',
          justifyContent: 'center',
        },

        '.level-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.1,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),

          'svg, img': {
            width: theme.spacing(0.875),
            height: theme.spacing(0.875),
          },

          svg: {
            fill: theme.palette.white.main,
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },
    },

    '.btn-box': {
      display: 'flex',
      gap: theme.spacing(0.5),
    },
  },

  '.user-profile-statistics-box': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1),
    marginTop: theme.spacing(1.5),

    '.text-box': {
      flexGrow: '1',

      '&:not(:last-child)': {
        borderRight: `1px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      },

      '.label-text': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        fontSize: theme.spacing(0.75),
        fontWeight: 400,
        lineHeight: 1.4,
        display: 'block',
        marginBottom: theme.spacing(0.25),
      },

      '.text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        'svg, img': {
          width: theme.spacing(1),
          height: theme.spacing(1),
        },

        svg: {
          fill: theme.palette.white.main,
        },

        img: {
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },
    },
  },
}));

export default UserProfileModalWrapper;
