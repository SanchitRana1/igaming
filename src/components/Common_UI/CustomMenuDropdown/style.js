import { Box, Menu, styled } from '@mui/material';

const DropdownWrapper = styled(Box)(({ theme }) => ({
  'svg.dropdown-icon': {
    width: `${theme.spacing(0.625)} !important`,
    height: `${theme.spacing(0.625)} !important`,
    fill: `${theme.palette.coolGrey.main} !important`,
    marginLeft: `${theme.spacing(0.625)} !important`,
    transition: '200ms all ease-in-out !important',
  },
}));

const MenuDropdownWrapper = styled(Menu)(({ theme }) => ({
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
        backgroundColor: theme.palette.indigoRainbow.main,
        border: 0,
        borderRadius: theme.spacing(0.25),
        fontFamily: "'Lexend', serif",
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        lineHeight: 1.4,
        overflow: 'hidden',
        padding: theme.spacing(0.5, 1),
        position: 'relative',
        transition: '200ms all ease-in-out',

        '.MuiTypography-root': {
          fontFamily: "'Lexend', serif",
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          lineHeight: 1.4,
        },

        '&:not(:last-child)': {
          marginBottom: theme.spacing(0.125),
        },

        '&:hover': {
          backgroundColor: theme.palette.liberty.main,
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
