import { Box, styled } from '@mui/material';

const PromotionCardWrapper = styled(Box)(({ theme }) => ({
  '&.promotion-card': {
    width: '100%',
    borderRadius: theme.spacing(0.75, 0.75, 0, 0),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    overflow: 'hidden',
    cursor: 'pointer',
    transition: '200ms all ease-in-out',

    '.promotion-card-body': {
      '--img-width': theme.spacing(10),
      width: '100%',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: theme.spacing(0.75),
      aspectRatio: '1920/1080',
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      padding: theme.spacing(1),
      position: 'relative',
      transition: '200ms all ease-in-out',

      '.img-wrap': {
        width: '100%',
        maxWidth: 'var(--img-width)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        filter: `drop-shadow(0 0 40px ${theme.palette.secondary.main})`,
        position: 'absolute',
        top: '50%',
        right: theme.spacing(1),
        transform: 'translateY(-50%)',

        '.img-box': {
          width: '80%',
          aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transformOrigin: 'right center',
          },
        },
      },

      '.body-text-box': {
        width: `calc(100% - var(--img-width))`,
        display: 'flex',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.25),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.5),
          fontWeight: 700,
          lineHeight: 1.3,
          textTransform: 'uppercase',
        },

        '.subtitle-text': {
          color: theme.palette.secondary.main,
          fontSize: theme.spacing(1.125),
          fontWeight: 600,
          lineHeight: 1.4,
          textTransform: 'uppercase',
        },

        '.para-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
        },
      },
    },

    '.promotion-card-footer': {
      width: '100%',

      '.footer-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.5),

        '.title-text': {
          width: '100%',
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
        },

        '.para-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: '2',
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        },

        '.date-time-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
        },

        '.level-chip': {
          backgroundColor: theme.palette.primary.main,
          borderRadius: theme.spacing(0.25),
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: theme.spacing(0.375),
          padding: theme.spacing(0.5, 0.75),
          marginBottom: theme.spacing(0.25),
        },
      },
    },

    // '&:hover': {
    //   '.promotion-card-body': {
    //     transform: `translateY(${theme.spacing(-0.5)})`,
    //   },
    // },
  },

  [theme.breakpoints.down('lg')]: {
    '&.promotion-card': {
      borderRadius: theme.spacing(0.5, 0.5, 0, 0),
      gap: theme.spacing(0.5),

      '.promotion-card-body': {
        borderRadius: theme.spacing(0.5),
      },

      '.promotion-card-footer': {
        '.footer-text-box': {
          gap: theme.spacing(0.25),

          '.title-text': {
            fontSize: theme.spacing(1),
          },

          '.para-text': {
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
          },

          '.date-time-text': {
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
          },

          '.level-chip': {
            backgroundColor: theme.palette.primary.main,
            borderRadius: theme.spacing(0.25),
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: theme.spacing(0.375),
            padding: theme.spacing(0.375, 0.75),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {},

  [theme.breakpoints.down('sm')]: {
    '&.promotion-card': {
      '.promotion-card-footer': {
        '.footer-text-box': {
          '.title-text': {
            fontSize: theme.spacing(0.875),
          },

          '.para-text': {
            fontSize: theme.spacing(0.75),
          },

          '.date-time-text': {
            fontSize: theme.spacing(0.75),
          },

          '.level-chip': {
            fontSize: theme.spacing(0.75),
          },
        },
      },
    },
  },
}));

export default PromotionCardWrapper;
