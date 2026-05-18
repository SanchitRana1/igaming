import { Box, styled } from '@mui/material';

const GetCurrenciesListWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0.5, 0),

  '.get-currencies-list-grid': {
    '--currencies-list-grid-number': 4,
    '--currencies-list-grid-gap': theme.spacing(0.75),
    display: 'grid',
    gridTemplateColumns: 'repeat(var(--currencies-list-grid-number), 1fr)',
    gap: 'var(--currencies-list-grid-gap)',
  },

  '.currency-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    border: `1px solid ${theme.palette.oxfordBlue.main}`,
    borderRadius: theme.spacing(0.375),
    overflow: 'hidden',
    cursor: 'pointer',
    padding: theme.spacing(1),
    transition: '200ms all ease-in-out',

    '.currency-card-body': {
      width: '100%',
      height: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      flexDirection: 'column',
      padding: theme.spacing(0),

      '.img-box': {
        width: theme.spacing(2),
        height: theme.spacing(2),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: `${theme.spacing(0)} auto ${theme.spacing(0.625)}`,

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },

      '.currency-name-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
      },
    },

    '&:hover': {
      borderColor: theme.palette.secondary.main,
      transform: 'scale(1.05)',
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.get-currencies-list-grid': {
      '--currencies-list-grid-gap': theme.spacing(0.5),
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.get-currencies-list-grid': {
      '--currencies-list-grid-number': 3,
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.get-currencies-list-grid': {
      '--currencies-list-grid-gap': theme.spacing(0.375),
    },

    '.currency-card': {
      '.currency-card-body': {
        '.currency-name-text': {
          fontSize: theme.spacing(0.75),
        },
      },
    },
  },
}));

export default GetCurrenciesListWrapper;
