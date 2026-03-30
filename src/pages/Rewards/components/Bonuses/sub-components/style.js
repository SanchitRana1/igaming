import { Box, styled } from '@mui/material';

const ClaimBonusModalWrapper = styled(Box)(({ theme }) => ({
  '.claim-bonus-wrap': {
    '.claim-bonus-box': {
      '.character-img-box': {
        width: '100%',
        maxWidth: theme.spacing(6.25),
        aspectRatio: '1/1',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginInline: 'auto',

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.75, 0),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
          marginBottom: theme.spacing(0.5),
        },

        '.para-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(1),
          },
        },
      },

      '.claim-bonus-details-statistics-wrap': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        padding: theme.spacing(1),
        marginTop: theme.spacing(1.5),

        '.claim-bonus-details-statistics-box': {
          width: '100%',
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.5),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(1),
          padding: theme.spacing(1),

          '.text-box': {
            flexGrow: '1',

            '&:not(:last-child)': {
              borderRight: `1px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            },

            '.label-text': {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
              lineHeight: 1.4,
              display: 'block',
              marginBottom: theme.spacing(0.25),
            },

            '.text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: theme.spacing(0.5),

              'svg, img': {
                width: theme.spacing(1),
                height: theme.spacing(1),
              },

              svg: {
                fill: theme.palette.white.main,
              },

              img: {
                objectFit: 'contain',
                objectPosition: 'center',
              },

              span: {
                color: 'inherit',
                fontSize: 'inherit',
                fontWeight: 'inherit',
                lineHeight: 'inherit',
              },
            },
          },
        },

        '.currency-select-box': {
          width: '100%',
          display: 'flex',
          flexDirection: 'column',

          '.label-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            display: 'block',
          },

          '.MuiFormControl-root': {
            '.MuiRadioGroup-row': {
              '.MuiFormControlLabel-root': {
                '.MuiRadio-root': {
                  svg: {
                    width: theme.spacing(1),
                    height: theme.spacing(1),
                    fill: theme.palette.coolGrey.main,
                  },

                  '&.Mui-checked': {
                    svg: {
                      fill: theme.palette.primary.main,
                    },
                  },
                },

                '.MuiFormControlLabel-label': {
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 400,
                  lineHeight: 1.4,
                },
              },
            },
          },
        },
      },

      '.bottom-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

        '.link-text': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textDecoration: 'underline',
          textAlign: 'center',
        },

        '.info-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'center',
          gap: theme.spacing(0.5),

          svg: {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            fill: theme.palette.coolGrey.main,
            marginTop: theme.spacing(0.063),
          },
        },
      },

      '.claim-bonus-btn-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: theme.spacing(0.5),
        marginTop: theme.spacing(1),
      },
    },
  },
}));

export default ClaimBonusModalWrapper;
