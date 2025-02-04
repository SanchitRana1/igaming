import { Box, styled } from '@mui/material';

const TabsWrapper = styled(Box)(({ theme }) => ({
  ".tabs-box": {
    ".MuiTabs-root": {
      width: "fit-content",
      minHeight: theme.spacing(3),
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(1.5),
      padding: theme.spacing(0.25),
      marginBottom: theme.spacing(1.75),

      ".MuiButtonBase-root.MuiTab-root": {
        "--tab-btn-color": theme.palette.white.main,
        minHeight: theme.spacing(2.5),
        borderRadius: theme.spacing(1.25),
        color: "var(--tab-btn-color)",
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1,
        textTransform: "capitalize",
        gap: theme.spacing(0.625),
        padding: theme.spacing(0.5, 0.875),
        transition: "200ms all ease-in-out",
        
        ".MuiTab-iconWrapper": {
          width: theme.spacing(1.125),
          height: theme.spacing(1.125),
          fill: "var(--tab-btn-color)",
          margin: theme.spacing(0),
          transition: "200ms all ease-in-out",
        },
      },

      ".MuiTabs-flexContainer": {
        gap: theme.spacing(0.5)
      },

      ".MuiTabs-scroller": {
        zIndex: 0,

        ".MuiTabs-indicator": {
          width: "100%",
          height: "100%",
          background: `conic-gradient(from 180deg, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
          borderRadius: theme.spacing(1.25),
          zIndex: -1,
        }
      }
    },

    ".custom-tab-panel": {
      width: "100%",
    }
  }
}));

export default TabsWrapper;
