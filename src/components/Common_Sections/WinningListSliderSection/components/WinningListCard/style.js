import { Box, styled } from '@mui/material';

const WinningListCardWrapper = styled(Box)(({ theme }) => ({
  '&.winning-list-card': {
    cursor: 'pointer',
    backgroundColor: theme.palette.oxfordBlue.main,
    borderRadius: theme.spacing(0.5),
    overflow: 'hidden',
    margin: theme.spacing(0),
    position: 'relative',
    transition: '200ms all ease-in-out',

    '.img-box': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(0.5),
      aspectRatio: '154/208',
      lineHeight: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      img: {
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        objectFit: 'cover',
        objectPosition: 'center',
      },
    },

    '.text-box': {
      marginTop: theme.spacing(0.5),

      '.user-name-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1.4,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        overflow: 'hidden',

        '.hidden': {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: theme.spacing(0.375),
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.75),
          fontStyle: 'italic',
        },
      },

      '.amount-text': {
        color: theme.palette.success.light,
        fontSize: theme.spacing(0.75),
        fontWeight: 700,
        lineHeight: 1.4,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(0.375),
        overflow: 'hidden',

        span: {
          color: 'inherit',
          fontSize: 'inherit',
          fontWeight: 'inherit',
          lineHeight: 'inherit',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          display: 'inline-block',
          overflow: 'hidden',
        },
      },

      img: {
        width: theme.spacing(0.75),
        height: theme.spacing(0.75),
        borderRadius: 'inherit',
        objectFit: 'cover',
        objectPosition: 'center',
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '&.winning-list-card': {
      borderRadius: theme.spacing(0.5),
    },
  },

  [theme.breakpoints.down('xs')]: {
    '&.winning-list-card': {
      borderRadius: theme.spacing(0.25),
    },
  },
}));

export default WinningListCardWrapper;
