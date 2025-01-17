import { Box, styled, CircularProgress } from '@mui/material';

const AuthModalWrapper = styled(Box)(({ theme }) => ({
  height: '100%',
  padding: theme.spacing(0),
  '& .dialog-title': {
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(2),
    fontWeight: '700',
    lineHeight: theme.spacing(2.6),
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: theme.spacing(2.438),
  },
  '& .MuiTypography-caption': {
    color: theme.palette.typographyText.textLight,
    fontSize: theme.spacing(1.125),
    fontWeight: '500',
    lineHeight: theme.spacing(1.35),
    textAlign: 'center',
  },
  '& .MuiTypography-button': {
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(1.125),
    fontWeight: '500',
    lineHeight: theme.spacing(1.35),
    textTransform: 'none',
    textAlign: 'center',
    cursor: 'pointer',
    margin: theme.spacing(0.25),
    transition: '300ms all',
    '&:hover': {
      color: theme.palette.typographyText.textActive,
    },
  },
  '& .vertical-divide-box': {
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    '& .vertical-divide': {
      height: `calc(100% - ${ theme.spacing(3) })`,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      overflow: 'hidden',
      '& .or-text': {
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(0.875),
        fontWeight: '700',
        lineHeight: theme.spacing(1.05),
        padding: theme.spacing(1.25),
      },
      '& .MuiDivider-root': {
        borderColor: theme.palette.border.border_01,
      },
    },
  },
  '& .horizontal-divide-box': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    '& .horizontal-divide': {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      overflow: 'hidden',
      '& .or-text': {
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(0.875),
        fontWeight: '700',
        lineHeight: theme.spacing(1.05),
        padding: theme.spacing(1.25),
      },
      '& .MuiDivider-root': {
        width: '100%',
        borderColor: theme.palette.border.border_01,
      },
    },
  },
  '& .social-signup-btn-wrap': {
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: theme.spacing(0.75),
    '& .social-signup-btn': {
      width: '100%',
      backgroundColor: theme.palette.lightShade.main,
      borderRadius: theme.spacing(0.25),
      color: theme.palette.darkShade.main,
      fontSize: theme.spacing(1),
      fontWeight: '500',
      lineHeight: theme.spacing(1.2),
      textTransform: 'none',
      justifyContent: 'flex-start',
      gap: theme.spacing(0.75),
      padding: theme.spacing(0.563, 0.75),
      '& .MuiButton-startIcon, & .MuiButton-endIcon': {
        margin: theme.spacing(0),
      },
      '& img': {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
      },
      '&:active': {
        transform: 'scale(0.95)',
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .dialog-title': {
      fontSize: theme.spacing(1.25),
      lineHeight: theme.spacing(1.875),
      textAlign: 'left',
      marginBottom: theme.spacing(1.5),
    },
    '& .MuiTypography-caption': {
      fontSize: theme.spacing(1),
      lineHeight: theme.spacing(1.25),
    },
    '& .MuiTypography-button': {
      fontSize: theme.spacing(1),
      lineHeight: theme.spacing(1.25),
    },
  },
}));

const LoginFormWrapper = styled(Box)(({ theme }) => ({
  height: '100%',
  padding: theme.spacing(0),
  '& .form-wrap': {
    width: '100%',
    maxWidth: theme.spacing(33.25),
    marginLeft: 'auto',
    marginRight: 'auto',
  },
}));

const SignupFormWrapper = styled(Box)(({ theme }) => ({
  height: '100%',
  padding: theme.spacing(0),
  '& .captcha-wrapper': {
    margin: 'auto',
    '& .captcha-error': {
      textAlign: 'center',
      margin: theme.spacing(0.5, 0, 0.3, 0),
      color: theme.palette.danger.main,
    },
  },
}));

const ForgotPasswordFormWrapper = styled(Box)(({ theme }) => ({
  height: '100%',
  padding: theme.spacing(0),
  '& .form-wrap': {
    width: '100%',
    maxWidth: theme.spacing(33.25),
    marginLeft: 'auto',
    marginRight: 'auto',
  },
}));

const SubmitLoaderWrapper = styled(CircularProgress)(({ theme }) => ({
  '&.MuiCircularProgress-root': {
    width: '24px !important',
    height: '24px !important',
    color: theme.palette.lightShade.main,
    '& svg': {
      width: '24px !important',
      height: '24px !important',
      color: theme.palette.lightShade.main,
    },
  },
}));

export { AuthModalWrapper, ForgotPasswordFormWrapper, LoginFormWrapper, SignupFormWrapper, SubmitLoaderWrapper };
