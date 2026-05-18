import { Box, styled } from '@mui/material';

const CMSWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),

  '.cms-section': {
    '.cms-wrap': {
      width: '100%',

      '.cms-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.75),
        padding: theme.spacing(1),
        margin: `${theme.spacing(0)} auto`,
        position: 'relative',
        marginBottom: theme.spacing(0.75),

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
        },

        '.text-box': {
          width: '100%',
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.45,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.75),
          overflowWrap: 'anywhere',
        },
      },
    },
  },
}));

export default CMSWrapper;
