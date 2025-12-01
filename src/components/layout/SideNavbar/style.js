import { Box, styled } from '@mui/material';

const SideNavbarWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.sideNavBarWidth,
  height: '100dvh',
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `1px 0 ${theme.palette.policeBlue.main}`,
  zIndex: 51,
  overflow: 'hidden',
  position: 'fixed',
  top: theme.spacing(0),
  left: theme.spacing(0),
  transition: '500ms all ease-in-out',

  '.sidenavbar-wrap': {
    height: 'inherit',
    overflow: 'hidden',

    '.sidenavbar-header': {
      width: '100%',
      height: theme.layoutComponent.headerHeight,
      backgroundColor: theme.palette.oxfordBlue.main,
      boxShadow: `0 1px ${theme.palette.policeBlue.main}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      overflow: 'hidden',
      zIndex: 1,
      padding: theme.spacing(0.5, 0.75),
      position: 'sticky',
      top: theme.spacing(0),

      '.menu-btn-box': {
        height: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        display: 'flex',
        alignItems: 'center',
        zIndex: 1,
      },

      '.btn-grp-box': {
        backgroundColor: theme.palette.cetaceanBlue.main,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(0.25),
        padding: theme.spacing(0.25),

        button: {
          backgroundRepeat: 'no-repeat !important',
          backgroundSize: 'cover !important',
          backgroundPosition: 'center !important',
          border: '0 !important',
          padding: `${theme.spacing(0.5, 0.75)} !important`,

          '&.active': {
            backgroundColor: `${theme.palette.primary.main} !important`,
            pointerEvents: 'none',
          },
        },
      },
    },

    '.sidenavbar-body': {
      height: `calc(100% - ${theme.layoutComponent.headerHeight})`,
      backgroundColor: theme.palette.oxfordBlue.main,
      overflowY: 'auto',
      zIndex: 0,
      margin: `${theme.spacing(0)} auto`,
      position: 'relative',
      scrollbarWidth: 'none',

      '.sidenavbar-body-inner': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.75),
        padding: theme.spacing(1, 0.75),
      },

      '.list-item-box': {
        '--list-bg-color': theme.palette.indigoRainbow.main,
        '--list-bg-color-hover': theme.palette.primary.main,
        '--list-bg-color-active': theme.palette.secondary.main,
        '--list-text-color': theme.palette.white.main,
        '--list-text-color-hover': theme.palette.white.main,
        '--list-text-color-active': theme.palette.oxfordBlue.main,
        width: '100%',
        maxWidth: theme.spacing(2.75),
        backgroundColor: 'var(--list-bg-color)',
        borderRadius: theme.spacing(0.5),
        overflow: 'hidden',
        listStyleType: 'none',
        padding: theme.spacing(0),
        margin: theme.spacing(0),

        '.list-item': {
          '&:not(:last-child)': {
            marginBottom: '1px',
          },

          '.nav-link': {
            '--list-item-box-bg-color': 'var(--list-bg-color)',
            '--nav-link-color': 'var(--list-text-color)',
            backgroundColor: 'var(--list-item-box-bg-color)',
            textDecoration: 'none',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            cursor: 'pointer',
            padding: theme.spacing(0),
            transition: '500ms all ease-in-out',

            '.icon-box': {
              width: theme.spacing(2.75),
              minWidth: theme.spacing(2.75),
              height: theme.spacing(2.75),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1,
              padding: theme.spacing(0.75),
              transition: '500ms all ease-in-out',

              svg: {
                width: theme.spacing(1),
                height: theme.spacing(1),
                fill: 'var(--nav-link-color)',
                transition: '500ms all ease-in-out',
              },

              img: {
                width: theme.spacing(1),
                height: theme.spacing(1),
                objectFit: 'contain',
                objectPosition: 'center',
                filter:
                  'brightness(0) saturate(100%) invert(90%) sepia(39%) saturate(1%) hue-rotate(193deg) brightness(107%) contrast(101%)',
                transition: '500ms all ease-in-out',
              },
            },

            '.text': {
              color: 'var(--nav-link-color)',
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              display: 'block',
              overflow: 'hidden',
              paddingRight: theme.spacing(0.75),
              transition: '500ms all ease-in-out',
            },

            '&.casino-sports-btn': {
              backgroundColor: 'transparent !important',
              backgroundImage: 'none !important',
              backgroundRepeat: 'no-repeat !important',
              backgroundSize: 'cover !important',
              backgroundPosition: 'center !important',
            },

            '@media (hover: hover)': {
              '&:hover': {
                '--list-item-box-bg-color': 'var(--list-bg-color-hover)',
                '--nav-link-color': 'var(--list-text-color-hover)',
              },
            },

            '&.active': {
              '--list-item-box-bg-color': 'var(--list-bg-color-active)',
              '--nav-link-color': 'var(--list-text-color-active)',

              '.icon-box': {
                img: {
                  filter:
                    'brightness(0) saturate(100%) invert(10%) sepia(26%) saturate(4304%) hue-rotate(200deg) brightness(99%) contrast(106%)',
                },
              },

              '&.casino-sports-btn': {
                backgroundImage: 'url("/assets/images/svg-images/btn-bg-img.svg") !important',

                '.icon-box': {
                  svg: {
                    fill: theme.palette.white.main,
                  },
                },
              },
            },
          },

          '.MuiAccordion-root.accordion': {
            backgroundColor: 'var(--list-bg-color)',
            borderRadius: theme.spacing(0),
            boxShadow: 'none',
            overflow: 'unset',
            margin: theme.spacing(0),

            '.accordion-header': {
              minHeight: 'unset',
              backgroundColor: 'transparent',
              borderRadius: theme.spacing(0),
              padding: theme.spacing(0),

              '.MuiAccordionSummary-content': {
                width: '100%',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                margin: theme.spacing(0),

                '.title-text': {
                  width: '100%',

                  '.nav-link': {
                    '.text': {
                      paddingRight: theme.spacing(2.25),
                    },
                  },
                },
              },

              '.MuiAccordionSummary-expandIconWrapper': {
                width: theme.spacing(0.75),
                height: theme.spacing(0.75),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                top: '50%',
                right: theme.spacing(0.75),
                transform: 'translateY(-50%) rotate(0deg)',

                span: {
                  width: 'inherit',
                  height: 'inherit',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                },

                svg: {
                  width: 'inherit',
                  height: 'inherit',
                  fill: 'var(--list-text-color)',
                },
              },

              '&.Mui-expanded': {
                minHeight: 'unset',

                '.MuiAccordionSummary-content': {
                  '.title-text': {
                    '.nav-link': {
                      backgroundColor: 'var(--list-bg-color-hover)',
                    },
                  },
                },

                '.MuiAccordionSummary-expandIconWrapper': {
                  transform: 'translateY(-50%) rotate(180deg)',
                },
              },
            },

            '.accordion-body': {
              borderTop: theme.spacing(0),
              padding: theme.spacing(0),

              '.list-item-box': {
                backgroundColor: theme.palette.cetaceanBlue.main,
                borderRadius: theme.spacing(0),
                padding: '1px 0',

                '.list-item': {
                  '.nav-link': {
                    backgroundColor: theme.palette.cetaceanBlue.main,

                    '@media (hover: hover)': {
                      '&:hover': {
                        backgroundColor: 'var(--list-bg-color-hover)',
                        color: 'var(--list-text-color-hover)',
                      },
                    },

                    '&.active': {
                      backgroundColor: 'var(--list-bg-color-active)',
                      color: 'var(--list-text-color-active)',
                    },
                  },
                },
              },
            },
          },

          '&:last-child': {
            '.list-item-box': {
              borderRadius: `${theme.spacing(0, 0, 0.5, 0.5)} !important`,
            },
          },
        },
      },

      '.coin-status-wrap': {
        width: `calc(100% + ${theme.spacing(1.5)})`,
        borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
        padding: theme.spacing(0, 0.75, 0.75),
        marginLeft: theme.spacing(-0.75),

        '.coin-status-box': {
          maxWidth: theme.spacing(2.75),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: theme.spacing(0.5),

          '.img-box': {
            width: theme.spacing(2.75),
            minWidth: theme.spacing(2.75),
            height: theme.spacing(2.75),
            backgroundColor: theme.palette.primary.main,
            borderRadius: theme.spacing(1.375),
            overflow: 'hidden',

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },

          '.text-box': {
            display: 'flex',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.25),

            '.title-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,
              display: 'none',
              margin: theme.spacing(0),
            },

            '.subtitle-text': {
              color: theme.palette.grey[500],
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
              lineHeight: 1.4,
              textAlign: 'center',
              margin: theme.spacing(0),
              fontStyle: 'italic',

              span: {
                fontSize: theme.spacing(0.625),
                fontWeight: 500,

                '&.minus-value': {
                  color: theme.palette.danger.light,
                },

                '&.plus-value': {
                  color: theme.palette.success.light,
                },
              },
            },
          },
        },

        '.text-btn-box': {
          minWidth: theme.spacing(13.5),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.25),
          marginTop: theme.spacing(0.75),

          button: {
            width: '100% !important',
            backgroundColor: `${theme.palette.indigoRainbow.main} !important`,
            padding: `${theme.spacing(0.5, 0.875)} !important`,

            '@media (hover: hover)': {
              '&:hover': {
                backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.2) !important`,
              },
            },
          },
        },

        '.icon-btn-box': {
          maxWidth: theme.spacing(2.75),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: theme.spacing(0.5),
          marginTop: theme.spacing(0.75),

          button: {
            width: `${theme.spacing(2.75)} !important`,
            minWidth: `${theme.spacing(2.75)} !important`,
            height: `${theme.spacing(2.75)} !important`,
            backgroundColor: `${theme.palette.indigoRainbow.main} !important`,
            borderRadius: `${theme.spacing(1.375)} !important`,

            img: {
              transform: 'scale(1.35)',
            },

            '@media (hover: hover)': {
              '&:hover': {
                backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.2) !important`,
              },
            },
          },
        },
      },

      '.icon-btn-grp-box': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),

        button: {
          width: `${theme.spacing(2.75)} !important`,
          minWidth: `${theme.spacing(2.75)} !important`,
          height: `${theme.spacing(2.75)} !important`,
          backgroundColor: `${theme.palette.indigoRainbow.main} !important`,
          borderRadius: `${theme.spacing(1.375)} !important`,

          '@media (hover: hover)': {
            '&:hover': {
              backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.2) !important`,
            },
          },
        },
      },

      '.race-wrap': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        cursor: 'pointer',
        gap: theme.spacing(0.125),
      },

      '.search-field-wrapper': {
        width: '100%',

        '.custom-input-field-box': {
          '.MuiFormControl-root': {
            '.MuiInputBase-root': {
              backgroundColor: `${theme.palette.indigoRainbow.main} !important`,
              borderRadius: `${theme.spacing(0.5)} !important`,

              '.MuiInputBase-input': {
                minHeight: `${theme.spacing(2.75)} !important`,

                '&::placeholder': {
                  color: `${theme.palette.white.main} !important`,
                },

                '&::-ms-input-placeholder': {
                  color: `${theme.palette.white.main} !important`,
                },
              },

              '.MuiInputAdornment-root': {
                '.icon-box': {
                  width: `${theme.spacing(2.75)} !important`,
                  minWidth: `${theme.spacing(2.75)} !important`,

                  svg: {
                    fill: `${theme.palette.white.main} !important`,
                  },
                },
              },

              '.MuiOutlinedInput-notchedOutline': {
                borderColor: `${theme.palette.indigoRainbow.main} !important`,
              },
            },
          },
        },
      },

      '.disabled': {
        opacity: '0.6 !important',
        cursor: 'not-allowed',
      },
    },
  },

  '&.sidenavbar-open': {
    maxWidth: theme.layoutComponent.sideNavBarWidthExpand,
    // transition: '500ms all ease-in-out',

    '.sidenavbar-wrap': {
      '.sidenavbar-body': {
        '.list-item-box': {
          maxWidth: '100%',
        },

        '.coin-status-wrap': {
          '.coin-status-box': {
            maxWidth: '100%',
            justifyContent: 'flex-start',
            flexDirection: 'row',

            '.text-box': {
              gap: theme.spacing(0),

              '.title-text': {
                whiteSpace: 'nowrap',
                display: 'block',
              },

              '.subtitle-text': {
                fontSize: theme.spacing(0.875),
                textAlign: 'left',
                whiteSpace: 'nowrap',

                span: {
                  fontSize: theme.spacing(0.75),
                },
              },
            },
          },

          '.icon-btn-box': {
            maxWidth: '100%',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    left: `-${theme.layoutComponent.sideNavBarWidthExpand}`,

    '&.sidenavbar-open': {
      left: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.sidenavbar-wrap': {
      '.sidenavbar-header': {
        height: theme.layoutComponent.headerHeightSmall,
      },

      '.sidenavbar-body': {
        height: `calc(100% - ${theme.layoutComponent.headerHeightSmall})`,
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    height: `calc(100dvh - ${theme.layoutComponent.headerHeightSmall})`,
    top: theme.layoutComponent.headerHeightSmall,

    '.sidenavbar-wrap': {
      '.sidenavbar-header': {
        '.btn-grp-box': {
          width: '100%',

          button: {
            width: '100% !important',
          },
        },
      },

      '.sidenavbar-body': {
        paddingBottom: theme.layoutComponent.mobileNavbarHeight,
      },
    },

    '&.sidenavbar-open': {
      maxWidth: '100%',
    },
  },
}));

const ResponsiveMenuButtonWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.sideNavBarWidth,
  height: theme.layoutComponent.headerHeight,
  backgroundColor: theme.palette.oxfordBlue.main,
  display: 'none',
  alignItems: 'center',
  zIndex: 51,
  padding: theme.spacing(0.5, 0.875),
  position: 'fixed',
  top: theme.spacing(0),
  left: theme.spacing(0),
  transition: '500ms all ease-in-out',

  [theme.breakpoints.down('xl')]: {
    display: 'flex',
  },

  [theme.breakpoints.down('lg')]: {
    height: theme.layoutComponent.headerHeightSmall,
  },

  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}));

export { SideNavbarWrapper, ResponsiveMenuButtonWrapper };
