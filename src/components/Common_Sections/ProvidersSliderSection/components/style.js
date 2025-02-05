import { Box, Button, styled } from "@mui/material";

const EmblaArrowButtons = styled(Button)(({ theme }) => ({
  width: theme.spacing(2.5),
  minWidth: theme.spacing(2.5),
  height: theme.spacing(2.5),
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  transition: "200ms all ease-in-out",

  "svg": {
    width: theme.spacing(0.75),
    height: theme.spacing(0.75),
    fill: theme.palette.white.main,
  },

  "&[disabled]": {
    opacity: 0.5,
    cursor: "no-drop",
  }
}));

const EmblaDotButtonWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('lg')]: {
  }
}));

export { EmblaArrowButtons, EmblaDotButtonWrapper };
