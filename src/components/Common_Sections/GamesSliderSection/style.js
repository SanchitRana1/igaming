import { Box, styled } from '@mui/material';

const GamesSliderWrapper = styled(Box)(({ theme }) => ({
  ".games-slider-section": {
    ".games-slider-wrap": {
      ".games-slider-box": {
        width: "100%",
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,

        ".heading-wrap": {
          ".heading-text-box": {

          },

          ".heading-btn-box": {
            ".slider-btn-box": {
              
            }
          }
        },

        ".embla": {
          "--embla-slide-number": "calc(100% / 8)",
          "--embla-slide-gap": theme.spacing(0.375),
          width: "100%",

          ".embla__viewport": {
            overflow: "hidden",

            ".embla__container": {
              display: "flex",
            
              ".embla__slide": {
                minWidth: "0",
                flex: "0 0 var(--embla-slide-number)",
                padding: "0 var(--embla-slide-gap)",
            
                ".game-card": {
                  
                }
              }
            }
          }
        }
      },
    },
  },
}));

export default GamesSliderWrapper;
