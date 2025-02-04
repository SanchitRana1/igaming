import { Box, styled } from '@mui/material';

const PromoBannerWrapper = styled(Box)(({ theme }) => ({
  ".promo-banner-section": {
    ".promo-banner-wrap": {
      ".promo-banner-box": {
        width: "100%",
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,

        ".promo-cards-grid": {
          "--promo-cards-grid-number": "3",
          "--promo-cards-grid-gap": theme.spacing(1),
          display: "grid",
          gridTemplateColumns: "repeat(var(--promo-cards-grid-number), 1fr)",
          gap: "var(--promo-cards-grid-gap)",
        },

        ".promo-card": {
          width: "100%",
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.625),
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: theme.spacing(1),
          padding: theme.spacing(0, 1),

          ".text-box": {
            width: "100%",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            flexDirection: "column",
            gap: theme.spacing(0.5),
            padding: theme.spacing(1, 0),

            ".label-text": {
              width: "fit-content",
              backgroundColor: theme.palette.tertiary.light,
              borderRadius: theme.spacing(0.75),
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.2,
              textAlign: "center",
              padding: theme.spacing(0.25, 0.625),
            },

            ".title-text": {
              color: theme.palette.white.main,
              fontSize: theme.spacing(1.25),
              fontWeight: 600,
              lineHeight: 1.4,
            },

            ".para-text": {
              color: theme.palette.brightGray.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.4,
              WebkitLineClamp: "2",
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box"
            },

            ".text-btn": {
              color: `${theme.palette.secondary.main} !important`,
              fontSize: `${theme.spacing(0.75)} !important`,
              fontWeight: "500 !important",
              lineHeight: "1.4 !important",
            },
          },

          ".img-box": {
            width: "100%",
            maxWidth: theme.spacing(9.375),
            height: "100%",
            padding: theme.spacing(1, 0),

            "img": {
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center",
            }
          },
        },
      },
    },
  },
}));

export default PromoBannerWrapper;
