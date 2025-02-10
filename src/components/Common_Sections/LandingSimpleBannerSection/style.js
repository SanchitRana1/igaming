import { Box, styled } from '@mui/material';

const LandingSimpleBannerWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75, 0)}`,

  '.landing-simple-banner-section': {
    '.landing-simple-banner-wrap': {
      width: '100%',

      '.landing-simple-banner-box': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(2),
        overflow: 'hidden',
        padding: theme.spacing(0, 7.375),
        position: 'relative',

        '.bg-img-box': {
          width: '100%',
          height: `calc(100% - ${theme.spacing(2.5)})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: theme.spacing(1),
          zIndex: -1,
          position: 'absolute',
          left: theme.spacing(0),
          bottom: theme.spacing(0),
        },

        '.text-box': {
          width: '100%',
          maxWidth: theme.spacing(40),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1.5),
          padding: theme.spacing(4.5, 0, 2),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(2.25),
            fontWeight: 600,
            lineHeight: 1.4,
          },
        },

        '.img-box': {
          width: '100%',
          maxWidth: theme.spacing(18.5),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: `${theme.spacing(0)} auto`,
          position: 'relative',

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },

          '.bg-circle': {
            width: '140%',
            aspectRatio: '1/1',
            borderRadius: '100%',
            zIndex: -1,
            filter: 'blur(50px)',
            position: 'absolute',
            left: '50%',
            bottom: '-30%',
            transform: 'translateX(-50%)',
          },
        },
      },
    },
  },
}));

export default LandingSimpleBannerWrapper;
