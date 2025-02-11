import { Menu, styled } from '@mui/material';

const MenuWrapper = styled(Menu)(({ theme }) => ({
  '.MuiMenu-paper': {
    backgroundColor: theme.palette.oxfordBlue.main,
    border: `1px solid ${theme.palette.policeBlue.main}`,
    borderRadius: theme.spacing(0.5),

    '.MuiList-root': {
      backgroundColor: 'inherit',
      borderRadius: 'inherit',
      padding: theme.spacing(0.5),

      '.MuiMenuItem-root': {
        backgroundColor: theme.palette.cetaceanBlue.main,
        borderRadius: theme.spacing(0.25),
        fontFamily: "'Lexend', serif",
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        lineHeight: 1.4,
        overflow: 'hidden',
        padding: theme.spacing(0.5, 1),
        position: 'relative',
        transition: '200ms all ease-in-out',

        '&:not(:last-child)': {
          marginBottom: theme.spacing(0.125),
        },

        '&:hover': {
          backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2)`,
        },

        '&.active, &.Mui-selected, &.Mui-focused': {
          backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.5)`,

          '&::before': {
            content: "''",
            width: '3px',
            height: '100%',
            backgroundColor: theme.palette.primary.main,
            position: 'absolute',
            top: theme.spacing(0),
            left: theme.spacing(0),
          },
        },
      },
    },
  },

  '&.notification-dropdown-menu': {
    '.MuiMenu-paper': {
      width: '100%',
      maxWidth: theme.spacing(20),

      '.MuiList-root': {
        '.MuiMenuItem-root': {
          padding: theme.spacing(0),

          '.notification-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'stretch',

            '.icon-box': {
              width: theme.spacing(3.5),
              minWidth: theme.spacing(3.5),
              backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.2)`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.spacing(0.5),

              svg: {
                width: theme.spacing(1.25),
                height: theme.spacing(1.25),
                fill: theme.palette.secondary.main,
              },
            },

            '.text-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              flexDirection: 'column',
              padding: theme.spacing(0.5, 1),

              '.title-text': {
                color: theme.palette.secondary.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.4,
              },

              '.subtitle-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 400,
                lineHeight: 1.4,
              },

              '.time-text': {
                color: theme.palette.spanishGray.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 400,
                lineHeight: 1.4,
                textAlign: 'right',
                display: 'block',
                marginTop: 'auto',
                marginLeft: 'auto',
              },
            },
          },
        },
      },
    },
  },
}));

export default MenuWrapper;
