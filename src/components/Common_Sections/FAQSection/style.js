import { Box, styled } from '@mui/material';

const FAQWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.faq-section': {
    '.faq-wrap': {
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

  [theme.breakpoints.down('lg')]: {
    margin: theme.spacing(2.5, 0),

    '.faq-section': {
      '.faq-wrap': {
        '.faq-box': {
          '.MuiAccordion-root.accordion': {
            '.accordion-header': {
              padding: theme.spacing(1),

              '.MuiAccordionSummary-content': {
                width: `calc(100% - ${theme.spacing(1.5)})`,

                '.title-text': {
                  fontSize: theme.spacing(1.125),
                },
              },

              '.MuiAccordionSummary-expandIconWrapper': {
                width: theme.spacing(1),
                height: theme.spacing(1),
                right: theme.spacing(1),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: theme.spacing(2, 0),

    '.faq-section': {
      '.faq-wrap': {
        '.faq-box': {
          '.MuiAccordion-root.accordion': {
            '.accordion-header': {
              padding: theme.spacing(1),

              '.MuiAccordionSummary-content': {
                width: `calc(100% - ${theme.spacing(1)})`,

                '.title-text': {
                  fontSize: theme.spacing(1),
                },
              },

              '.MuiAccordionSummary-expandIconWrapper': {
                width: theme.spacing(0.75),
                height: theme.spacing(0.75),
                right: theme.spacing(0.75),
              },
            },
          },
        },
      },
    },
  },
}));

export default FAQWrapper;
