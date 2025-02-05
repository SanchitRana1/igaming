import { Box, styled } from '@mui/material';

const AuthFormWrapper = styled(Box)(({ theme }) => ({
  ".auth-form-box": {
    ".text-box": { 
      margin: theme.spacing(0.75, 0), 
    },

    ".title-text": {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.25),
      fontWeight: 700,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.25),
    },
    ".para-text": {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,

      "&.para-text-grey": { 
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
      },
    },

    ".btn-box": { 
      margin: `${theme.spacing(1.5)} auto`, 
    },
    
    ".or-text-box": {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: theme.spacing(0.75),
      overflow: "hidden",
      margin: `${theme.spacing(1.5)} auto`, 
      
      ".text": {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: "center",
        whiteSpace: "nowrap",
      },
      
      ".MuiDivider-root": {
        width: "100%",
        borderColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
      }
    },
    
    ".form-switch-box": {
      display: "flex",
      justifyContent: "center", 
      alignItems: "center", 
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: theme.spacing(0.5),
    
      ".label-text": {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: "center",
        padding: `${theme.spacing(1.125, 0)} auto !important`,
      },
    
      ".base-btn": { 
        textTransform: "none !important" 
      },
    },
    
    ".form-stepper-box": {
      width: "100%",
      minHeight: theme.spacing(1.625),
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: theme.spacing(1),
      margin: `${theme.spacing(0.5)} auto`, 
    
      ".text-btn": {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,
 
        "svg": { 
          fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,
        }
      }
    },
    
    ".form-stepper-progress-bar-box": {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: theme.spacing(0.5),
    
      ".MuiLinearProgress-root": {
        width: "100%",
        height: theme.spacing(0.5),
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),
    
        ".MuiLinearProgress-bar": {
          backgroundColor: theme.palette.secondary.main,
        }
      }
    },
    
    ".MuiFormControlLabel-root.custom-checkbox-field": {
      ".MuiCheckbox-root, .MuiFormControlLabel-label": {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,
    
      },
      ".MuiCheckbox-root.Mui-checked": {
        color: `theme.palette.secondary.main !important`,
      }
    }
  },

  ".social-auth-buttons-box": {
    margin: `${theme.spacing(1.5)} auto`,

    ".base-btn": {
      minHeight: `${theme.spacing(3.5)} !important`,
      borderRadius: `${theme.spacing(0.5)} !important`,
      justifyContent: "flex-start !important",
      gap: `${theme.spacing(0.75)} !important`,
      padding: `${theme.spacing(1)} !important`,
      
      ".MuiButton-icon": {
        margin: `${theme.spacing(0)} !important`,

        "svg, img": {
          width: `${theme.spacing(1.5)} !important`,
          height: `${theme.spacing(1.5)} !important`,
        }
      }
    }
  }
}));

export default AuthFormWrapper;
