import { Box, styled } from '@mui/material';

const FreeBetModalWrapper = styled(Box)(({ theme }) => ({
  '.free-bet-wrap': {
    '.free-bet-box': {
      '.banner-wrap': {
        width: '100%',
        backgroundImage: 'url("../../../public/assets/images/stock-images/welcome-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.75),
        aspectRatio: '504/165',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing(1.25),
        margin: theme.spacing(0, 0, 1),

        '.banner-box': {
          width: '100%',
          maxWidth: theme.spacing(11.5),
          aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.75, 0),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
          marginBottom: theme.spacing(0.5),
        },

        '.para-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(1),
          },
        },
      },

      '.terms-box': {
        width: '100%',
        overflowY: 'auto',
      },

      '.list-text-wrap': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),
        padding: theme.spacing(1),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.875),
        marginTop: theme.spacing(1.5),

        '.list-text-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(0.75),

          '.label-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            textAlign: 'left',
          },

          '.detail-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            textAlign: 'right',
          },
        },
      },

      '.btn-box': {
        width: '100%',
        margin: `${theme.spacing(1)} auto ${theme.spacing(1)} `,
      },

      '.bottom-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

        '.link-text': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textDecoration: 'underline',
          textAlign: 'center',
        },

        '.info-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'center',
          gap: theme.spacing(0.5),

          svg: {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            fill: theme.palette.coolGrey.main,
            marginTop: theme.spacing(0.063),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.free-bet-wrap': {
      '.free-bet-box': {
        '.banner-wrap': {
          '.banner-box': {
            maxWidth: theme.spacing(8),
          },
        },
      },
    },
  },
}));

export default FreeBetModalWrapper;
