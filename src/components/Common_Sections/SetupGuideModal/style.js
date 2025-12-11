import { Box, styled } from '@mui/material';

const SetupGuideModalWrapper = styled(Box)(({ theme }) => ({
  ol: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    paddingLeft: theme.spacing(1.25),

    li: {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1),
      fontWeight: 400,
      lineHeight: 1.4,

      '.sub-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 400,
        lineHeight: 1.4,
        display: 'block',
        marginTop: theme.spacing(0.25),
      },
    },
  },

  '.video-guide-box': {
    width: '100%',
    backgroundColor: theme.palette.cetaceanBlue.main,
    borderRadius: theme.spacing(0.875),
    aspectRatio: '16/9',
    marginTop: theme.spacing(1.75),
  },
}));

export default SetupGuideModalWrapper;
