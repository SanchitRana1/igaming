import { Box, styled } from '@mui/material';

const WinningListSliderWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(2)} auto`,

  ".winning-list-slider-section": {
    ".winning-list-slider-wrap": {
      ".winning-list-slider-box": {
        width: "100%",
        maxWidth: theme.layoutComponent.containerWidth,
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.625),
        padding: theme.spacing(0.75),
        margin: `${theme.spacing(0)} auto`,

        ".embla": {
          "--embla-slide-number": "calc(100% / 12)",
          "--embla-slide-gap": theme.spacing(0.75),
          width: "100%",
          borderRadius: theme.spacing(0.625),
          overflow: "hidden",

          ".embla__viewport": {
            overflow: "hidden",
            margin: `${theme.spacing(0)} calc(var(--embla-slide-gap) - var(--embla-slide-gap) - var(--embla-slide-gap))`,

            ".embla__container": {
              display: "flex",
            
              ".embla__slide": {
                minWidth: "0",
                flex: "0 0 var(--embla-slide-number)",
                padding: "0 var(--embla-slide-gap)",
              }
            }
          }
        }
      },
    },
  },

  [theme.breakpoints.down('xxl')]: {
    ".winning-list-slider-section": {
      ".winning-list-slider-wrap": {
        ".winning-list-slider-box": {
          ".embla": {
            "--embla-slide-number": "calc(100% / 10)",
            "--embla-slide-gap": theme.spacing(0.625),
          }
        }
      }
    }
  },
  
  [theme.breakpoints.down('xl')]: {
    ".winning-list-slider-section": {
      ".winning-list-slider-wrap": {
        ".winning-list-slider-box": {
          ".embla": {
            "--embla-slide-number": "calc(100% / 9)",
            "--embla-slide-gap": theme.spacing(0.625),
          }
        }
      }
    }
  },
  
  [theme.breakpoints.down('lg')]: {
    ".winning-list-slider-section": {
      ".winning-list-slider-wrap": {
        ".winning-list-slider-box": {
          ".embla": {
            "--embla-slide-number": "calc(100% / 8)",
            "--embla-slide-gap": theme.spacing(0.5),
          }
        }
      }
    }
  },

  [theme.breakpoints.down('md')]: {
    ".winning-list-slider-section": {
      ".winning-list-slider-wrap": {
        ".winning-list-slider-box": {          
          ".embla": {
            "--embla-slide-number": "calc(100% / 7)",
            "--embla-slide-gap": theme.spacing(0.25),
          }
        }
      }
    }
  },

  [theme.breakpoints.down('sm')]: {
    ".winning-list-slider-section": {
      ".winning-list-slider-wrap": {
        ".winning-list-slider-box": {
          ".embla": {
            "--embla-slide-number": "calc(100% / 6)",
            "--embla-slide-gap": theme.spacing(0.25),
          }
        }
      }
    }
  },

  [theme.breakpoints.down('xs')]: {
    ".winning-list-slider-section": {
      ".winning-list-slider-wrap": {
        ".winning-list-slider-box": {
          ".embla": {
            "--embla-slide-number": "calc(100% / 5)",
            "--embla-slide-gap": theme.spacing(0.25),
          }
        }
      }
    }
  },
}));

export default WinningListSliderWrapper;
