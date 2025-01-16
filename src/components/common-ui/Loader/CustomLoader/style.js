import { Box, styled } from '@mui/material';

const CustomLoaderWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '& .loader-box': {
    width: '100%',
    height: `calc(100dvh - ${ theme.spacing(6.375) })`,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    '& .loader': {
      width: theme.spacing(3.125),
      height: theme.spacing(5),
      background: `linear-gradient( ${ theme.palette.solidColor.main } ${ theme.spacing(1.875) }, transparent 0) no-repeat`,
      backgroundSize: theme.spacing(0.125, 2.5),
      backgroundPosition: '50% 0px',
      borderTop: `${ theme.spacing(0.313) } solid ${ theme.palette.lightShade.main }`,
      borderBottom: `${ theme.spacing(0.313) } solid ${ theme.palette.lightShade.main }`,
      display: 'inline-block',
      position: 'relative',
      animation: 'spinx 5s linear infinite',
    },
    '& .loader:before, & .loader:after': {
      content: '""',
      width: theme.spacing(2.5),
      height: theme.spacing(2.188),
      background: theme.palette.lightShade.light_04,
      borderRadius: theme.spacing(0, 0, 1.25, 1.25),
      backgroundSize: '100% auto',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: theme.spacing(0, 0),
      position: 'absolute',
      top: theme.spacing(0),
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'lqt 5s linear infinite',
    },
    '& .loader:after': {
      borderRadius: theme.spacing(1.25, 1.25, 0, 0),
      top: 'auto',
      bottom: theme.spacing(0),
      animation: 'lqb 5s linear infinite',
    },
    '@keyframes lqt': {
      '0%, 100%': {
        backgroundImage: `linear-gradient( ${ theme.palette.solidColor.main } ${ theme.spacing(2.5) }, transparent 0)`,
        backgroundPosition: theme.spacing(0, 0),
      },
      '50%': {
        backgroundImage: `linear-gradient( ${ theme.palette.solidColor.main } ${ theme.spacing(2.5) }, transparent 0)`,
        backgroundPosition: theme.spacing(0, 2.5),
      },
      '50.1%': {
        backgroundImage: `linear-gradient( ${ theme.palette.solidColor.main } ${ theme.spacing(2.5) }, transparent 0)`,
        backgroundPosition: theme.spacing(0, -2.5),
      },
    },
    '@keyframes lqb': {
      '0%': {
        backgroundImage: `linear-gradient( ${ theme.palette.solidColor.main } ${ theme.spacing(2.5) }, transparent 0)`,
        backgroundPosition: theme.spacing(0, 2.5),
      },
      '100%': {
        backgroundImage: `linear-gradient( ${ theme.palette.solidColor.main } ${ theme.spacing(2.5) }, transparent 0)`,
        backgroundPosition: theme.spacing(0, -2.5),
      },
    },
    '@keyframes spinx': {
      '0%, 49%': {
        transform: 'rotate(0deg)',
        backgroundPosition: `50% ${ theme.spacing(2.25) }`,
      },
      '51%, 98%': {
        transform: 'rotate(180deg)',
        backgroundPosition: `50% ${ theme.spacing(0.25) }`,
      },
      '100%': {
        transform: 'rotate(360deg)',
        backgroundPosition: `50% ${ theme.spacing(2.25) }`,
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .loader-box': {
      height: `calc(100dvh - ${ theme.spacing(6.875) })`,
    },
  },
}));

export default CustomLoaderWrapper;
