import { Box, styled } from '@mui/material';

const SportsbookOddsWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto`,

  '.tabs-wrapper': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(1.75)} auto`,

    '.tabs-box': {
      '.MuiTabs-root': {
        width: 'fit-content',
      },
    },
  },

  '.sportsbook-odds-section': {
    '.sportsbook-odds-wrap': {
      '.sportsbook-odds-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.back-btn-content-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.75),

          '.text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.5),

            '.heading-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(1.25),
              fontWeight: 600,
              lineHeight: 1.4,
            },

            '.para-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },
        },

        '.MuiAccordion-root.accordion': {
          width: '100%',
          margin: theme.spacing(0),

          '.accordion-body': {
            padding: theme.spacing(0),
          },
        },

        '.sportsbook-odds-grid': {
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: theme.spacing(0.5),
          padding: theme.spacing(1),

          '.odds-date-time-text': {
            color: theme.palette.vistaBlue.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gridColumn: 'span 3 / span 3',

            span: {
              color: theme.palette.vistaBlue.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.4,
            },
          },

          '.odds-market-name-box': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gridColumn: 'span 9 / span 9',
            gridColumnStart: '4',
            gap: theme.spacing(1),
            overflow: 'hidden',

            '.odds-market-name': {
              color: theme.palette.vistaBlue.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.4,
              textAlign: 'center',
            },

            '.MuiDivider-root': {
              borderColor: theme.palette.darkElectricBlue.main,
              flexGrow: 1,
            },
          },

          '.odds-teams-name-wrap': {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gridColumn: 'span 4 / span 4',
            gridRow: 'span 2 / span 2',
            gridRowStart: '2',
            gap: theme.spacing(0.5),

            '.odds-teams-name-box': {
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: theme.spacing(0.5),

              '.odds-team-name': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
              },
            },

            '.odds-options-box': {
              '.icon-default-btn': {
                '--default-btn-text': `${theme.palette.darkElectricBlue.main} !important`,
                width: `${theme.spacing(2)} !important`,
                minWidth: `${theme.spacing(2)} !important`,
                height: `${theme.spacing(2)} !important`,
                padding: `${theme.spacing(0.25)} !important`,

                'svg, img': {
                  width: `${theme.spacing(1)} !important`,
                  height: `${theme.spacing(1)} !important`,
                },

                '&:hover': {
                  '--default-btn-text': `${theme.palette.white.main} !important`,
                },
              },
            },
          },

          '.odds-btn-box': {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gridColumn: 'span 7 / span 7',
            gridRow: 'span 2 / span 2',
            gridColumnStart: '5',
            gridRowStart: '2',
            gap: theme.spacing(0.5),

            '.base-btn': {
              display: 'flex',
              justifyContent: 'flex-start !important',
              alignItems: 'flex-start !important',
              flexDirection: 'column !important',
              padding: `${theme.spacing(0.5, 0.75)} !important`,

              span: {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,

                '&.odds-value-text': {
                  color: theme.palette.secondary.main,
                  fontWeight: 600,
                },
              },

              '&.bet-place': {
                backgroundColor: `${theme.palette.primary.main} !important`,
              },

              '&.all-market-btn, &.locked-market-btn': {
                justifyContent: 'center !important',
                alignItems: 'center !important',
                flexDirection: 'row !important',
              },
            },
          },

          '.odds-markets-count-box': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gridRow: 'span 2 / span 2',
            gridColumnStart: '12',
            gridRowStart: '2',
          },
        },

        '.parent-accordion-box': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.75),

          '.child-accordion-box': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.75),
            padding: theme.spacing(1, 0.5),

            '.MuiAccordion-root.accordion': {
              border: `1px solid ${theme.palette.liberty.main}`,

              '.accordion-header': {
                backgroundColor: theme.palette.liberty.main,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1.75)} auto`,
    },
  },

  [theme.breakpoints.down('md')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1)} auto`,
    },

    '.sportsbook-odds-section': {
      '.sportsbook-odds-wrap': {
        '.sportsbook-odds-box': {
          '.sportsbook-odds-grid': {
            gridTemplateRows: 'repeat(6, 1fr)',

            '&:not(:last-child)': {
              borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
            },

            '.odds-date-time-text': {
              gridColumn: 'span 11 / span 11',
            },

            '.odds-market-name-box': {
              gridColumn: 'span 12 / span 12',
              gridColumnStart: '1',
              gridRowStart: '4',
            },

            '.odds-teams-name-wrap': {
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 2 / span 2',
              gridColumnStart: '1',
              gridRowStart: '2',
            },

            '.odds-btn-box': {
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 2 / span 2',
              gridColumnStart: '1',
              gridRowStart: '5',
            },

            '.odds-markets-count-box': {
              gridColumnStart: '12',
              gridRowStart: '1',
              gridRowEnd: '2',
            },
          },
        },
      },
    },
  },
}));

export default SportsbookOddsWrapper;
