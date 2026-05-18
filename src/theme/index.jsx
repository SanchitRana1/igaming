import { createTheme } from '@mui/material';

const theme = createTheme({
  spacing: (factor) => `${1 * factor}rem`,
  palette: {
    mode: 'dark',
    primary: {
      main: 'rgb(50, 92, 232)',
      mainOpacity: '50, 92, 232',
      light: 'rgb(91, 124, 236)',
      lightOpacity: '91, 124, 236',
      dark: 'rgb(35, 64, 162)',
      darkOpacity: '35, 64, 162',
    },
    // secondary: {
    //   main: 'rgb(141, 225, 165)',
    //   mainOpacity: '141, 225, 165',
    //   light: 'rgb(163, 231, 183)',
    //   lightOpacity: '163, 231, 183',
    //   dark: 'rgb(98, 157, 115)',
    //   darkOpacity: '98, 157, 115',
    // },

    secondary: {
      main: 'rgb(0, 231, 219)',
      mainOpacity: '0, 231, 219',
      light: 'rgb(51, 237, 226)', // lighter variant
      lightOpacity: '51, 237, 226',
      dark: 'rgb(0, 189, 178)', // darker variant
      darkOpacity: '0, 189, 178',
    },
    tertiary: {
      main: 'rgb(29, 55, 98)',
      mainOpacity: '29, 55, 98',
      light: 'rgb(74, 95, 129)',
      lightOpacity: '74, 95, 129',
      dark: 'rgb(16, 40, 78)',
      darkOpacity: '16, 40, 78',
    },
    indigo: {
      main: 'rgb(99, 66, 249)',
      mainOpacity: '99, 66, 249',
      light: 'rgb(130, 103, 250)',
      lightOpacity: '130, 103, 250',
      dark: 'rgb(69, 46, 174)',
      darkOpacity: '69, 46, 174',
    },
    oxfordBlue: {
      main: 'rgb(2, 27, 68)',
      mainOpacity: '2, 27, 68',
    },
    cetaceanBlue: {
      main: 'rgb(0, 7, 48)',
      mainOpacity: '0, 7, 48',
    },
    policeBlue: {
      main: 'rgb(53, 73, 105)',
      mainOpacity: '53, 73, 105',
    },
    frenchSkyBlue: {
      main: 'rgb(138, 144, 255)',
      mainOpacity: '138, 144, 255',
    },
    vistaBlue: {
      main: 'rgb(128, 164, 223)',
      mainOpacity: '128, 164, 223',
    },
    darkElectricBlue: {
      main: 'rgb(78, 95, 124)',
      mainOpacity: '78, 95, 124',
    },
    queenBlue: {
      main: 'rgb(72, 97, 138)',
      mainOpacity: '72, 97, 138',
    },
    liberty: {
      main: 'rgb(84, 89, 183)',
      mainOpacity: '84, 89, 183',
    },
    indigoRainbow: {
      main: 'rgb(35, 65, 114)',
      mainOpacity: '35, 65, 114',
    },
    blueYonder: {
      main: 'rgb(89, 115, 158)',
      mainOpacity: '89, 115, 158',
    },
    metallicBlue: {
      main: 'rgb(59, 85, 128)',
      mainOpacity: '59, 85, 128',
    },
    caribbeanGreen: {
      main: 'rgb(24, 213, 156)',
      mainOpacity: '24, 213, 156',
    },
    spanishGray: {
      main: 'rgb(153, 153, 153)',
      mainOpacity: '153, 153, 153',
    },
    coolGrey: {
      main: 'rgb(138, 144, 162)',
      mainOpacity: '138, 144, 162',
    },
    brightGray: {
      main: 'rgb(239, 239, 239)',
      mainOpacity: '239, 239, 239',
    },
    richBlack: {
      main: 'rgb(0, 4, 33)',
      mainOpacity: '0, 4, 33',
    },
    sunglow: {
      main: 'rgb(255, 199, 48)',
      mainOpacity: '255, 199, 48',
    },
    orangeRYB: {
      main: 'rgb(244, 160, 0)',
      mainOpacity: '244, 160, 0',
    },
    success: {
      main: 'rgb(46, 125, 50)',
      mainOpacity: '46, 125, 50',
      light: 'rgb(76, 175, 80)',
      lightOpacity: '76, 175, 80',
      dark: 'rgb(27, 94, 32)',
      darkOpacity: '27, 94, 32',
    },
    danger: {
      main: 'rgb(211, 47, 47)',
      mainOpacity: '211, 47, 47',
      light: 'rgb(239, 83, 80)',
      lightOpacity: '239, 83, 80',
      dark: 'rgb(198, 40, 40)',
      darkOpacity: '198, 40, 40',
    },
    warning: {
      main: 'rgb(237, 108, 2)',
      mainOpacity: '237, 108, 2',
      light: 'rgb(255, 152, 0)',
      lightOpacity: '255, 152, 0',
      dark: 'rgb(230, 81, 0)',
      darkOpacity: '230, 81, 0',
    },
    info: {
      main: 'rgb(2, 136, 209)',
      mainOpacity: '2, 136, 209',
      light: 'rgb(3, 169, 244)',
      lightOpacity: '3, 169, 244',
      dark: 'rgb(1, 87, 155)',
      darkOpacity: '1, 87, 155',
    },
    white: {
      main: 'rgb(255, 255, 255)',
      mainOpacity: '255, 255, 255',
    },
    black: {
      main: 'rgb(0, 0, 0)',
      mainOpacity: '0, 0, 0',
    },
    freshman: {
      main: 'rgb(138, 146, 168)',
      mainOpacity: '138, 146, 168',
    },
    bronze: {
      main: 'rgb(161, 96, 32)',
      mainOpacity: '161, 96, 32',
    },
    silver: {
      main: 'rgb(193, 207, 231)',
      mainOpacity: '193, 207, 231',
    },
    gold: {
      main: 'rgb(255, 192, 53)',
      mainOpacity: '255, 192, 53',
    },
    platinum: {
      main: 'rgb(229, 228, 226)',
      mainOpacity: '229, 228, 226',
    },
    diamond: {
      main: 'rgb(129, 220, 255)',
      mainOpacity: '129, 220, 255',
    },
    sapphire: {
      main: 'rgb(201, 142, 255)',
      mainOpacity: '201, 142, 255',
    },
    obsidian: {
      main: 'rgb(234, 51, 60)',
      mainOpacity: '234, 51, 60',
    },
    ranger: {
      main: 'rgb(213, 99, 222)',
      mainOpacity: '213, 99, 222',
    },
    warrior: {
      main: 'rgb(255, 67, 150)',
      mainOpacity: '255, 67, 150',
    },
    royal: {
      main: 'rgb(255, 183, 98)',
      mainOpacity: '255, 183, 98',
    },
    flatGold: {
      main: 'rgba(253, 182, 20, 1)',
    },
    freshMint: {
      main: 'rgba(141, 225, 165, 1)',
    },
    regentGray: {
      main: 'rgba(138, 144, 162, 1)',
    },
    Gallery: {
      mainOpacity: 'rgba(239, 239, 239, 1)',
      mainOpacity500: 'rgba(239, 239, 239, 0.5)',
    },
    japaneseBlue: {
      main: 'rgba(29, 55, 98, 1)',
    },
    perfectGray: {
      main: 'rgba(162, 162, 162, 1)',
    },
    snow: {
      main: 'rgba(255, 255, 255, 1)',
    },
    camouflageBlue: {
      main: 'rgba(40, 76, 132, 1)',
    },

    // gradient: {
    //   sidebarBg: '',
    // },
  },
  typography: {
    fontFamily: ['Figtree', 'Rubik'].join(','),
    fontWeightThin: 100,
    fontWeightExtraLight: 200,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightSemiBold: 600,
    fontWeightBold: 700,
    fontWeightExtraBold: 800,
    fontWeightBoldBlack: 900,
  },
  shadows: ['none'],
  breakpoints: {
    values: {
      us: 0,
      xs: 481,
      sm: 641,
      md: 769,
      lg: 1025,
      xl: 1281,
      xxl: 1536,

      customModal_sm: 546,
      customModal_md: 800,
    },
  },
  layoutComponent: {
    headerHeight: '5rem',
    headerHeightSmall: '4rem',
    sideNavBarWidth: '4.25rem',
    sideNavBarWidthExpand: '15rem',
    mobileNavbarHeight: '4rem',
    betSlipWidth: '20rem',
    containerWidth: '86.25rem',
  },
});

export default theme;
