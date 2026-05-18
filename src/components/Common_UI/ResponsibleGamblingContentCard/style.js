import { Card, styled } from '@mui/material';

const CardWrapper = styled(Card)(({ theme }) => ({
  '&.responsible-gambling-content-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    backgroundImage: 'none',
    borderRadius: theme.spacing(0.75),
    padding: theme.spacing(1),

    '.responsible-gambling-content-card-header': {
      padding: theme.spacing(0, 1),

      '.MuiCardHeader-content': {
        borderBottom: `1px solid ${theme.palette.tertiary.main}`,
        padding: theme.spacing(0.5, 0),

        '.MuiCardHeader-title': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),
        },

        '.responsible-gambling-content-card-header-title': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
        },

        '.responsible-gambling-content-card-header-subtitle': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          marginTop: theme.spacing(0.5),
        },
      },
    },

    '.responsible-gambling-content-card-body': {
      padding: theme.spacing(1.5, 1),
    },

    '.responsible-gambling-content-card-actions': {
      borderTop: `1px solid ${theme.palette.tertiary.main}`,
      justifyContent: 'flex-end',
      padding: theme.spacing(1.5, 0, 0),
    },

    '.heading-text-box': {
      width: '100%',
      minHeight: theme.spacing(9.375),
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: theme.spacing(0.5),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing(1),
      marginBottom: theme.spacing(1.5),

      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(2.5),
        fontWeight: 800,
        lineHeight: 1.4,
      },

      '.heading-brand-logo-img': {
        width: "100%",
        maxWidth: theme.spacing(11.5),
        height: 'auto',
        
      }
    },
  },

  [theme.breakpoints.down('lg')]: {
    '&.responsible-gambling-content-card': {
      '.responsible-gambling-content-card-header': {
        padding: theme.spacing(0),
      },

      '.responsible-gambling-content-card-body': {
        padding: theme.spacing(1.5, 0),
      }
    }
  }
}));

export default CardWrapper;
