import { Box, styled } from '@mui/material';

const CMSWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.spacing(60.125),
  marginLeft: 'auto',
  marginRight: 'auto',
  '& .cms-section': {
    width: '100%',
    maxWidth: theme.spacing(60.125),
    overflow: 'hidden',
    margin: `${ theme.spacing(2) } auto ${ theme.spacing(0) }`,
  },
  '& .cms-section>*': {
    padding: theme.spacing(0),
    margin: theme.spacing(0),
  },
  '& .heading-text': {
    fontFamily: 'Aeonik-Bold',
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(1.5),
    fontWeight: '700',
    lineHeight: theme.spacing(1.75),
    letterSpacing: theme.spacing(0.125),
    marginBottom: theme.spacing(4),
  },
  '& ol, & ul': {
    counterReset: 'item',
    padding: theme.spacing(0, 0, 0, 1.5),
    marginBottom: theme.spacing(1.5),
  },
  '& ol li:before': {
    content: 'counters(item, ".") " "',
    counterIncrement: 'item',
  },
  '& p': {
    marginBottom: theme.spacing(1.5),
    '& span, & span': {
      listStyleType: 'disc',
      display: 'list-item',
      marginLeft: theme.spacing(1.5),
    },
  },
  '& a': {
    color: theme.palette.typographyText.textMain,
    '&:hover': {
      color: theme.palette.typographyText.textActive,
    },
  },
}));

export default CMSWrapper;
