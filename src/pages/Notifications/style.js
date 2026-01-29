import { Box, styled } from '@mui/material';

const NotificationsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '.notifications-section': {
    '.notifications-wrap': {
      '.notifications-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(1)} auto`,

        '.MuiAccordionDetails-root': {
          padding: theme.spacing(1.25, 1.5),

          '.accordion-content': {
            display: 'flex',
            alignItems: 'flex-start',
          },

          '.notification-description': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.85),
            lineHeight: 1.6,
            fontWeight: 500,

            // spacing between text & inline icon
            img: {
              width: theme.spacing(1.75),
              height: theme.spacing(1.75),
              objectFit: 'contain',
              verticalAlign: 'middle',
              margin: theme.spacing(0, 0.5),
            },

            // improve readability
            '& strong': {
              fontWeight: 600,
              color: theme.palette.secondary.main,
            },

            '& span': {
              display: 'inline-flex',
              alignItems: 'center',
            },
          },
        },

        '.MuiAccordion-root.accordion': {
          '.accordion-header': {
            // backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.5)`,
            padding: theme.spacing(0),

            '.MuiAccordionSummary-content': {
              position: 'relative',

              // '&::before': {
              //   content: "''",
              //   width: '3px',
              //   height: '100%',
              //   backgroundColor: theme.palette.primary.main,
              //   position: 'absolute',
              //   top: theme.spacing(0),
              //   left: theme.spacing(0),
              // },

              '.title-text': {
                width: '100%',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'stretch',

                '.icon-box': {
                  width: theme.spacing(3.875),
                  minWidth: theme.spacing(3.875),
                  backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.2)`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: theme.spacing(0.75),

                  svg: {
                    width: theme.spacing(2),
                    height: theme.spacing(2),
                    // fill: theme.palette.primary.main,
                  },

                  img: {
                    width: theme.spacing(2),
                    height: theme.spacing(2),
                    objectFit: 'contain',
                    objectPosition: 'center',
                  },
                },

                '.text-box': {
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'flex-start',
                  flexDirection: 'column',
                  gap: theme.spacing(0.125),
                  padding: theme.spacing(0.75, 1),

                  '.title-text': {
                    // color: theme.palette.secondary.main,
                    fontSize: theme.spacing(0.875),
                    fontWeight: 500,
                    lineHeight: 1.4,
                  },

                  '.subtitle-text': {
                    color: theme.palette.white.main,
                    fontSize: theme.spacing(0.75),
                    fontWeight: 400,
                    lineHeight: 1.4,
                  },

                  '.time-text': {
                    color: theme.palette.spanishGray.main,
                    fontSize: theme.spacing(0.625),
                    fontWeight: 400,
                    lineHeight: 1.4,
                    textAlign: 'right',
                    display: 'block',
                    marginTop: theme.spacing(0.25),
                    marginLeft: 'auto',
                  },
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default NotificationsWrapper;
