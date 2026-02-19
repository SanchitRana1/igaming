import { Box, styled } from '@mui/material';

const ChallengeCardWrapper = styled(Box)(({ theme }) => ({
  '&.challenge-card-wrapper': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    borderRadius: theme.spacing(0.5),
    overflow: 'hidden',
    transition: '300ms all ease-in-out',

    '.game-img-wrap': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,

      '.game-img-box': {
        width: '100%',
        aspectRatio: '154/208',
        lineHeight: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        },
      },
    },

    '.card-body': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.75),
      padding: theme.spacing(0.875),

      '.para-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 400,
        lineHeight: 1.4,
      },

      '.text-img-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        '.img-box': {
          width: theme.spacing(1.5),
          minWidth: theme.spacing(1.5),
          height: theme.spacing(1.5),
          lineHeight: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },

        '.text-box': {
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.25),
          overflow: 'hidden',

          '.label-text': {
            width: '100%',
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            lineHeight: 1,
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          },

          '.value-text': {
            width: '100%',
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1,
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          },
        },
      },

      '.challenge-btn': {
        width: '100% !important',
        minWidth: 'unset !important',
        minHeight: `${theme.spacing(2.875)} !important`,
        backgroundColor: `${theme.palette.indigo.main} !important`,
        border: `1px solid transparent !important`,
        borderRadius: `${theme.spacing(0.25)} !important`,
        fontFamily: '"Lexend", serif !important',
        color: `${theme.palette.white.main} !important`,
        fontSize: `${theme.spacing(0.875)} !important`,
        fontWeight: `600 !important`,
        lineHeight: `1.2 !important`,
        textTransform: 'capitalize !important',
        textDecoration: 'none !important',
        display: 'flex !important',
        justifyContent: 'center !important',
        alignItems: 'center !important',
        flexDirection: 'column !important',
        gap: `${theme.spacing(0.125)} !important`,
        cursor: 'pointer !important',
        overflow: 'hidden !important',
        padding: `${theme.spacing(0.375, 1)} !important`,
        position: 'relative !important',
        transition: '200ms all ease-in-out !important',

        'span.MuiTypography-root': {
          fontSize: `${theme.spacing(0.625)} !important`,
          fontWeight: `400 !important`,
          lineHeight: `1.2 !important`,
        },

        '.btn-inner-box': {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: theme.spacing(0.25),

          '.icon-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            lineHeight: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },

          'span.btn-inner-text': {
            fontSize: `${theme.spacing(0.875)} !important`,
            fontWeight: `500 !important`,
            lineHeight: `1.2 !important`,
          },
        },

        '&:hover': {
          backgroundColor: `${theme.palette.indigo.dark} !important`,
        },
      },
    },

    '@media (hover: hover) and (pointer: fine)': {
      '&:hover': {
        transform: `translateY(${theme.spacing(-0.75)})`,
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '&.challenge-card-wrapper': {
      '.card-body': {
        '.text-img-box': {
          '.img-box': {
            width: theme.spacing(1.25),
            minWidth: theme.spacing(1.25),
            height: theme.spacing(1.25),
          },

          '.text-box': {
            '.value-text': {
              fontSize: theme.spacing(0.75),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {},

  [theme.breakpoints.down('sm')]: {},
}));

export default ChallengeCardWrapper;
