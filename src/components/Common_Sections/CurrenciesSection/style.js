import { Box, styled } from "@mui/material";

const CurrenciesWrapper = styled(Box)(({ theme }) => ({
  ".currencies-section": {
    borderTop: `1px solid ${theme.palette.tertiary.light}`,
    borderBottom: `1px solid ${theme.palette.tertiary.light}`,
    padding: theme.spacing(1.25, 0),
    margin: `${theme.spacing(0)} auto`,

    ".currencies-wrap": {
      "--logo-box-border-radius": "0",
      width: "100%",
      margin: `${theme.spacing(0)} auto`,

      ".logo-img-box": {
        borderRadius: "var(--logo-box-border-radius)",
        aspectRatio: "75/22",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        img: {
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "center"
        }
      },

      ".embla": {
        width: "100%",
        pointerEvents: "none",
        filter: `drop-shadow(0px 4px 4px rgba(${theme.palette.black.mainOpacity}, 0.15))`,
        WebkitFilter: `drop-shadow(0px 4px 4px rgba(${theme.palette.black.mainOpacity}, 0.15))`,

        ".embla__viewport": {
          borderRadius: "var(--logo-box-border-radius)",
          overflow: "hidden",

          ".embla__container": {
            display: "flex",

            ".embla__slide": {
              "--slides-number": "calc(100% / 7)",
              minWidth: theme.spacing(0),
              flex: "0 0 var(--slides-number)",
              padding: theme.spacing(0, 1)
            }
          }
        }
      }
    }
  },

  [theme.breakpoints.down('lg')]: {
    ".currencies-section": {
      ".currencies-wrap": {
        ".embla": {
          ".embla__viewport": {
            ".embla__container": {
              ".embla__slide": {
                "--slides-number": "calc(100% / 6)",
                padding: theme.spacing(0, 0.75)
              }
            }
          }
        }
      }
    }
  },

  [theme.breakpoints.down('md')]: {
    ".currencies-section": {
      padding: theme.spacing(1, 0),

      ".currencies-wrap": {
        ".embla": {
          ".embla__viewport": {
            ".embla__container": {
              ".embla__slide": {
                "--slides-number": "calc(100% / 5)",
                padding: theme.spacing(0, 0.5)
              }
            }
          }
        }
      }
    }
  },

  [theme.breakpoints.down('xs')]: {
    ".currencies-section": {
      ".currencies-wrap": {
        ".embla": {
          ".embla__viewport": {
            ".embla__container": {
              ".embla__slide": {
                "--slides-number": "calc(100% / 4)",
                padding: theme.spacing(0, 0.5)
              }
            }
          }
        }
      }
    }
  }
}));

export default CurrenciesWrapper;
