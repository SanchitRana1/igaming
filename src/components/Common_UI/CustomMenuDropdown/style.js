import { Box, Menu, styled } from '@mui/material';

const DropdownWrapper = styled(Box)(({ theme }) => ({
  'svg.dropdown-icon': {
    width: `${theme.spacing(0.625)} !important`,
    height: `${theme.spacing(0.625)} !important`,
    fill: `${theme.palette.coolGrey.main} !important`,
    order: '1 !important',
    marginLeft: `${theme.spacing(0.625)} !important`,
    transition: '200ms all ease-in-out !important',
  },
}));

const MenuDropdownWrapper = styled(Menu)(({ theme }) => ({
  '&.providers-menu .MuiMenu-paper': {
    width: theme.spacing(15),
    maxHeight: theme.spacing(35),
    overflowY: 'auto',
  },

  '.MuiMenu-paper': {
    backgroundColor: theme.palette.oxfordBlue.main,
    backgroundImage: 'none',
    border: `1px solid ${theme.palette.policeBlue.main}`,
    borderRadius: theme.spacing(0.5),
    marginTop: theme.spacing(0.5),

    '.MuiList-root': {
      backgroundColor: 'inherit',
      borderRadius: 'inherit',
      padding: `${theme.spacing(0.5)} !important`,

      '.MuiMenuItem-root': {
        '--item-color': theme.palette.white.main,
        backgroundColor: theme.palette.indigoRainbow.main,
        border: 0,
        borderRadius: theme.spacing(0.25),
        fontFamily: "'Lexend', serif",
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        overflow: 'hidden',
        padding: theme.spacing(0.5, 0.75),
        position: 'relative',
        transition: '200ms all ease-in-out',

        '.checkbox-indicator': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          border: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.6)`,
          borderRadius: theme.spacing(0.25),
          flexShrink: 0,
          transition: '200ms all ease-in-out',
          position: 'relative',

          '&.checked': {
            backgroundColor: theme.palette.secondary.main,
            borderColor: theme.palette.secondary.main,

            '&::after': {
              content: "''",
              position: 'absolute',
              // top: theme.spacing(0.15),
              left: theme.spacing(0.375),
              width: theme.spacing(0.5),
              height: theme.spacing(0.85),
              border: `3px solid ${theme.palette.white.main}`,
              borderTop: 0,
              borderLeft: 0,
              transform: 'rotate(45deg)',
            },
          },
        },

        '.icon-box': {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          'svg, img': {
            width: '100%',
            height: '100%',
          },

          svg: {
            fill: 'var(--item-color)',
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },

        '.MuiTypography-root': {
          fontFamily: "'Lexend', serif",
          color: 'var(--item-color)',
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '&:not(:last-child)': {
          height: theme.spacing(2.5),
          marginBottom: theme.spacing(0.125),
        },

        '&:hover': {
          backgroundColor: theme.palette.indigo.main,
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
}));

export { DropdownWrapper, MenuDropdownWrapper };
