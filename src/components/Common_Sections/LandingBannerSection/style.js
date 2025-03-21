import { Box, styled } from "@mui/material";

const LandingBannerWrapper = styled(Box)(({ theme }) => ({
  ".landing-banner-section": {
    marginTop: theme.spacing(-1.25),

    ".landing-banner-wrap": {
      width: "100%",
      backgroundImage: "url('../../../../assets/images/stock-images/landing-banner-bg-img.webp')",
      backgroundRepeat: "no-repeat",
      backgroundSize: "cover",
      backgroundPosition: "bottom left",
      padding: theme.spacing(3.25, 0),

      ".landing-banner-box": {
        width: "100%",
        maxWidth: theme.layoutComponent.containerWidth,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: theme.spacing(2),
        margin: `${theme.spacing(0)} auto`,

        ".text-box": {
          width: "100%",
          maxWidth: theme.spacing(32.875),
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexDirection: "column",
          gap: theme.spacing(2.75),

          ".title-text": {
            color: theme.palette.white.main,
            fontSize: `clamp(${theme.spacing(1.125)}, 3.5vw, ${theme.spacing(4)})`,
            fontWeight: 600,
            lineHeight: 1.3
          }
        },

        ".img-wrap": {
          width: "100%",
          maxWidth: theme.spacing(43.625),
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: theme.spacing(2),

          ".img-box": {
            width: "100%",
            borderRadius: theme.spacing(1),
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: theme.spacing(0.25),

            "&:nth-child(odd)": {
              background: `linear-gradient(${theme.palette.primary.main}, transparent)`,
              animationDelay: "-6000ms"
            },

            "&:nth-child(even)": {
              background: `linear-gradient(${theme.palette.secondary.main}, transparent)`,
            },

            img: {
              width: "100%",
              maxWidth: "100%",
              height: "auto",
              borderRadius: theme.spacing(0.75)
            },
          }
        }
      }
    }
  },

  [theme.breakpoints.down('md')]: {
    ".landing-banner-section": {
      ".landing-banner-wrap": {
        padding: theme.spacing(2, 0, 1),

        ".landing-banner-box": {
          gap: theme.spacing(1),

          ".text-box": {
            gap: theme.spacing(1),
          },

          ".img-wrap": {
            gap: theme.spacing(0.75),

            ".img-box": {
              borderRadius: theme.spacing(0.625),
              padding: theme.spacing(0.125),

              img: {
                borderRadius: theme.spacing(0.5)
              },
            }
          }
        }
      }
    },
  },
}));

export default LandingBannerWrapper;
