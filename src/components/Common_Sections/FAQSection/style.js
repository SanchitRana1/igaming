import { Box, styled } from '@mui/material';

const FAQWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.faq-section': {
    '.faq-wrap': {
      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1.75),
        fontWeight: 600,
        lineHeight: 1.4,
        marginBottom: theme.spacing(1.25),
      },

      '.faq-box': {
        '.MuiAccordion-root.accordion': {
          '.accordion-header': {
            backgroundColor: theme.palette.oxfordBlue.main,
            padding: theme.spacing(1.25),

            '.MuiAccordionSummary-content': {
              width: `calc(100% - ${theme.spacing(2)})`,

              '.title-text': {
                fontSize: theme.spacing(1.25),
                fontWeight: 600,
              },
            },

            '.MuiAccordionSummary-expandIconWrapper': {
              width: theme.spacing(1.25),
              height: theme.spacing(1.25),
              right: theme.spacing(1.25),

              svg: {
                fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
              },
            },
          },
        },
      },
    },
  },
}));

export default FAQWrapper;
