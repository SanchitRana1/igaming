import { Box, styled } from '@mui/material';

const RaceWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  margin: `${theme.spacing(0)}`,

  '.race-box': {
    width: '100%',
    backgroundColor: theme.palette.cetaceanBlue.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    padding: theme.spacing(0.75),

    '.img-box': {
      width: theme.spacing(2),
      minWidth: theme.spacing(2),
      height: theme.spacing(2.5),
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

    '.text-box': {
      '.title-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
        display: 'block',
        margin: theme.spacing(0),
      },

      '.subtitle-text': {
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 600,
        lineHeight: 1.4,
        fontStyle: 'italic',
        whiteSpace: 'nowrap',
        display: 'block',
        margin: theme.spacing(0),
        textWrap: 'auto',
      },
    },

    '.time-counter': {
      width: 'fit-content',
      minHeight: theme.spacing(1.25),
      backgroundColor: theme.palette.indigo.main,
      borderRadius: theme.spacing(1.25),
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.68),
      fontWeight: 500,
      lineHeight: 1.5,
      textAlign: 'center',
      whiteSpace: 'nowrap',
      padding: theme.spacing(0.25, 0.5),
      marginLeft: 'auto',
      // boxShadow: `0 2px 5px 1px ${theme.palette.secondary.main}`,
    },

    '.active': {
      backgroundColor: theme.palette.success.main,
    },
  },
}));

export default RaceWrapper;
