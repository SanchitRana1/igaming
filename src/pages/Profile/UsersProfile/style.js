// import { object } from "prop-types";
import { Box } from "@mui/material/index";
import { styled } from "@mui/styles/index";
// import { Padding } from "@mui/icons-material/index";

export const UploadProfileWrapper = styled(Box)(({ theme }) => {
    return {
        "& .MuiTypography-h6": {
            fontWeight: '700',
            margin: theme.spacing(0, 0, 2, 0)
        },

        "& .profile-upload": {
            width: theme.spacing(26),
            height: theme.spacing(26),
            borderRadius: theme.spacing(1),
            padding: theme.spacing(1),
            overflow: 'hidden',
            objectFit: 'cover',
            border: '2px dashed var(--primary-400)',
            background: 'var(--primary-100)',
            cursor: 'pointer',
            "& img": {
                width: '100%',
                height: '100%',
                borderRadius: theme.spacing(1),
            }
        },

        "& .upload-profile-box": {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),
            [theme.breakpoints.down('sm')]: {
                alignItems: 'center',
            }
        },

        "& .profile-upload-btn-wrap": {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(1.5),
        },

        "& .loading-box": {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
        }
    };
});