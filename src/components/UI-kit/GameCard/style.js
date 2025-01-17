/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import { Box, styled } from '@mui/material';

const GameCardWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .MuiCard-root': {
    backgroundColor: theme.palette.solidColor.transparent,
    backgroundImage: 'none',
    borderRadius: theme.spacing(0.438),
    boxShadow: theme.customShadows[0],
    transition: '300ms all',
    '& .MuiSkeleton-root': {
      width: '100%',
      height: '100%',
      display: 'block',
      position: 'relative',
      '&::before': {
        content: '""',
        display: 'block',
        paddingTop: '136.67%',
      },
    },
    '& .MuiCardContent-root': {
      padding: theme.spacing(0),
      position: 'relative',
      '& .game-img-box': {
        position: 'relative',
        '&::before': {
          content: '""',
          display: 'block',
          paddingTop: '136.67%',
        },
        '& img': {
          width: '100%',
          height: '100%',
          // objectFit: 'cover',
          objectFit: 'fill',
          objectPosition: 'center',
          position: 'absolute',
          inset: theme.spacing(0),
        },
      },
      '& .card-overlay': {
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.darkShade.dark_07,
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        opacity: '0',
        position: 'absolute',
        inset: theme.spacing(0),
        transition: '300ms all',
        '& .play-btn': {
          width: '100%',
          height: '100%',
          borderRadius: theme.spacing(0),
          padding: theme.spacing(1),
          transition: '300ms all',
          '& svg': {
            width: theme.spacing(4),
            height: theme.spacing(4),
            fill: theme.palette.typographyText.textMain,
            filter: `drop-shadow(${theme.customShadows[2]})`,
            transform: 'scale(0)',
            transition: '300ms all',
          },
          '&:active': {
            '& svg': {
              transform: 'scale(0.95) !important',
            },
          },
        },
        '& .favorite-btn': {
          width: theme.spacing(2.5),
          height: theme.spacing(2.5),
          padding: theme.spacing(0.5),
          position: 'absolute',
          top: theme.spacing(0),
          right: theme.spacing(0),
          '& svg': {
            width: theme.spacing(1.25),
            height: theme.spacing(1.25),
            fill: theme.palette.typographyText.textMain,
            filter: `drop-shadow(${theme.customShadows[2]})`,
            transform: 'scale(0)',
            transition: '300ms all',
          },
          '&:active': {
            '& svg': {
              transform: 'scale(0.95) !important',
            },
          },
          '&.Mui-checked': {
            '& svg': {
              fill: theme.palette.typographyText.textActive,
              filter: `drop-shadow(${theme.customShadows[3]})`,
            },
          },
        },
      },
    },
    '&:hover': {
      transform: `translateY(${theme.spacing(-0.625)})`,
      '& .MuiCardContent-root': {
        '& .card-overlay': {
          opacity: '1',
          '& .play-btn': {
            '& svg': {
              transform: 'scale(1)',
            },
          },
          '& .favorite-btn': {
            '& svg': {
              transform: 'scale(1)',
            },
          },
        },
      },
    },
  },
}));

export default GameCardWrapper;
