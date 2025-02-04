import { Box, styled } from "@mui/material";

const FooterWrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  backgroundColor: theme.palette.oxfordBlue.main,
  marginTop: "auto",

  ".footer-wrap": {
    width: "100%",
    padding: theme.spacing(2.5, 2, 0),
    margin: `${theme.spacing(0)} auto`,

    ".footer-container": {
      width: "100%",
      maxWidth: theme.spacing(75.625),
      margin: `${theme.spacing(0)} auto`,

      ".footer-nav-links-grid": {
        "--footer-nav-links-grid-number": 5,
        "--footer-nav-links-grid-gap": theme.spacing(1.5),
        display: "grid",
        gridTemplateColumns: "repeat(var(--footer-nav-links-grid-number), 1fr)",
        gap: "var(--footer-nav-links-grid-gap)",
        marginBottom: theme.spacing(2),
      },

      ".footer-nav-link-wrap": {
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        flexDirection: "column",
        gap: theme.spacing(1),

        ".title-text": {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1),
          fontWeight: 500,
          lineHeight: 1.4,
          textTransform: "uppercase",
        },

        ".footer-nav-link-box": {
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          flexDirection: "column",
          gap: theme.spacing(0.75),

          ".link-text": {
            "--current-color": theme.palette.coolGrey.main,
            "--hover-current-color": theme.palette.secondary.main,
            color: "var(--current-color)",
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
            textDecoration: "none",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: theme.spacing(0.25),
            transition: "200ms all ease-in-out",

            ".icon-box": {
              width: theme.spacing(1.125),
              minWidth: theme.spacing(1.125),
              height: theme.spacing(1.125),
              display: "flex",
              justifyContent: "center",
              alignItems: "center",

              "svg": {
                width: theme.spacing(0.625),
                height: theme.spacing(0.625),
                fill: "var(--current-color)",
                transition: "200ms all ease-in-out"
              }
            },

            "&:hover": {
              color: "var(--hover-current-color)",

              ".icon-box": {
                "svg": {
                  fill: "var(--hover-current-color)"
                }
              }
            }
          },
        },
      },

      ".footer-text-box": {
        width: "100%",
        maxWidth: theme.spacing(67.25),
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: theme.spacing(1.25),
        padding: theme.spacing(2, 0),
        margin: `${theme.spacing(0)} auto`,

        ".footer-social-box": {
          width: "100%",
          maxWidth: theme.spacing(17.25),
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: theme.spacing(0.5),
          margin: `${theme.spacing(0)} auto`,
        },

        ".brand-logo-box": {
          width: "100%",
          maxWidth: theme.spacing(7.125),
          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          img: {
            width: "100%",
            maxWidth: "100%",
            height: "auto"
          }
        },

        ".footer-text": {
          color: theme.palette.spanishGray.main,
          fontSize: theme.spacing(0.813),
          fontWeight: 400,
          lineHeight: 1.4,
          textAlign: "center",

          "&.strong-text": {
            fontWeight: 700
          }
        },

        ".footer-text-link": {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.813),
          fontWeight: 400,
          lineHeight: 1.4,
          textDecoration: "none",
          textAlign: "center",
          transition: "200ms all ease-in-out",

          "&:hover": {
            color: theme.palette.secondary.main
          }
        },

        ".footer-text-link-box": {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          ".footer-text": {
            borderRight: `1px solid ${theme.palette.spanishGray.main}`,
            padding: theme.spacing(0, 0.5),

            "&:last-child": {
              borderRight: "none"
            }
          }
        }
      }
    },
  },
}));

export default FooterWrapper;
