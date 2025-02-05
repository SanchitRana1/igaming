import { Box, styled } from '@mui/material';

const ToasterWrapper = styled(Box)(({ theme }) => ({
  ".custom-toast": {
    background: `${theme.palette.oxfordBlue.main} !important`,
    borderLeft: `${theme.spacing(0.25)} solid !important`,
    borderRadius: `${theme.spacing(0.625)} !important`,
    boxShadow: `0px 4px 12px rgba(${theme.palette.black.mainOpacity}, 0.3) !important`,
    color: `${theme.palette.white.main} !important`,
    fontSize: `${theme.spacing(0.875)} !important`,
    fontWeight: "500 !important",
    display: "flex !important",
    alignItems: "center !important",
    gap: `${theme.spacing(0.625)} !important`,
    padding: `${theme.spacing(0.875, 1.125)} !important`,
    
    ".Toastify__toast-body": {
      padding: `${theme.spacing(0)} !important`,
    },
    
    "& .Toastify__toast-icon": { 
      marginRight: `${theme.spacing(0.875)} !important`,

      "svg": {
        width: `${theme.spacing(1.25)} !important`,
        height: `${theme.spacing(1.25)} !important`,
      }
    },
  
    "&.custom-toast-success": { 
      borderLeftColor: `${theme.palette.success.main} !important`,
      "& .Toastify__toast-icon": { 
        "svg": {
          fill: `${theme.palette.success.main} !important`,
        }
      },
    },
    
    "&.custom-toast-error": { 
      borderLeftColor: `${theme.palette.danger.main} !important`, 
      "& .Toastify__toast-icon": { 
        "svg": {
          fill: `${theme.palette.danger.main} !important`,
        }
      },
    },
    
    "&.custom-toast-warning": { 
      borderLeftColor: `${theme.palette.warning.main} !important`, 
      "& .Toastify__toast-icon": { 
        "svg": {
          fill: `${theme.palette.warning.main} !important`,
        }
      },
    },
    
    "&.custom-toast-info": { 
      borderLeftColor: `${theme.palette.info.main} !important`, 
      "& .Toastify__toast-icon": { 
        "svg": {
          fill: `${theme.palette.info.main} !important`,
        }
      },
    },
  },
}));

export default ToasterWrapper;
