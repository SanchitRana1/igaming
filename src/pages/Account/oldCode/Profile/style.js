/* eslint-disable template-curly-spacing */
import { Box, CircularProgress, Skeleton, styled } from '@mui/material';

const AppearanceWrapper = styled(Box)(({ theme }) => ({
  '& .large-input-field': {
    '& .MuiInputBase-root': {
      backgroundColor: theme.palette.solidColor.transparent,
      '& .MuiInputBase-input': {
        height: theme.spacing(2.5),
        color: theme.palette.typographyText.textActive,
        fontSize: theme.spacing(2.25),
        padding: theme.spacing(1.75, 1, 0.5, 0),
      },
      '& .MuiIconButton-root': {
        width: theme.spacing(3),
        height: theme.spacing(3),
        display: 'none',
        padding: theme.spacing(0.688),
        '& svg': {
          width: `${theme.spacing(1.625)} !important`,
          height: `${theme.spacing(1.625)} !important`,
        },
        '&:active': {
          transform: 'scale(0.95)',
        },
      },
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: theme.spacing(0),
      },
      '&.Mui-readOnly': {
        backgroundColor: theme.palette.solidColor.transparent,
        pointerEvents: 'none',
        '& .MuiInputBase-input': {
          color: theme.palette.typographyText.textMain,
        },
        '& .MuiIconButton-root': {
          display: 'block',
          pointerEvents: 'all',
        },
      },
      '&.Mui-readOnly:hover, &.Mui-readOnly.Mui-focused': {
        backgroundColor: theme.palette.solidColor.transparent,
        '& .MuiInputBase-input': {
          color: theme.palette.typographyText.textMain,
        },
      },
      '&:hover, &.Mui-focused': {
        backgroundColor: theme.palette.solidColor.transparent,
        '& .MuiInputBase-input': {
          color: theme.palette.typographyText.textActive,
        },
      },
    },
    '& .MuiInputLabel-root': {
      transform: `translate(${theme.spacing(0)}, ${theme.spacing(1.125)}) scale(1)`,
      '&.MuiInputLabel-shrink': {
        fontWeight: 'bold',
        letterSpacing: theme.spacing(0.031),
        transform: `translate(${theme.spacing(0)}, ${theme.spacing(0.5)}) scale(0.65)`,
      },
    },
  },
  '& .profile-settings-checkbox': {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: theme.spacing(0.688),
    margin: theme.spacing(0),
    '& .MuiCheckbox-root svg': {
      width: theme.spacing(2),
      height: theme.spacing(2),
    },
    '& .label-text-box': {
      '& .MuiTypography-subtitle1': {
        fontFamily: 'Aeonik-Bold',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(1.25),
        lineHeight: theme.spacing(1.375),
        letterSpacing: theme.spacing(0.031),
        textTransform: 'capitalize',
        marginBottom: theme.spacing(1),
      },
      '& .MuiTypography-subtitle2': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.938),
        lineHeight: theme.spacing(1.063),
        letterSpacing: theme.spacing(0.031),
        textTransform: 'capitalize',
        marginBottom: theme.spacing(0.5),
      },
    },
  },
}));

const LinkedAccountsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .linked-btn': {
    width: theme.spacing(2.5),
    minWidth: 'unset !important',
    height: theme.spacing(2.5),
    padding: theme.spacing(0.5),
    '& .MuiIconButton-root': {
      minWidth: 'unset !important',
    },
    '& svg': {
      width: theme.spacing(1.5),
      height: theme.spacing(1.5),
      fill: theme.palette.button.contrastTextLight,
      transition: '300ms all',
    },
    '&:active': {
      '& svg': {
        transform: 'scale(0.95) !important',
      },
    },
    '&.Mui-checked': {
      '& svg': {
        fill: theme.palette.button.contrastTextActive,
      },
    },
  },
}));

const PasswordResetWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
}));

const VerificationWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
}));

const AccountInfoWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .edit-btn': {
    minHeight: 'unset',
    fontSize: theme.spacing(0.75),
    lineHeight: 'normal',
    padding: theme.spacing(0.5, 0.875),
    marginLeft: 'auto',
  },
}));

const StatusLoaderWrapper = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  '& .MuiSkeleton-circular': {
    width: theme.spacing(1),
    height: theme.spacing(1),
    margin: 'auto',
    position: 'relative',
    top: theme.spacing(0.063),
  },
  '& .MuiSkeleton-root': {
    backgroundColor: `${theme.palette.solidColor.white} !important`,
  },
  '& .MuiSkeleton-text': {
    width: theme.spacing(8),
    height: theme.spacing(1),
    margin: 'auto',
    marginLeft: theme.spacing(0.25),
  },
}));

const StepsLoaderWrapper = styled(Skeleton)(({ theme }) => ({
  width: theme.spacing(0.625),
  height: theme.spacing(2),
  display: 'inline-flex',
  verticalAlign: theme.spacing(0.625),
  position: 'relative',
}));

const SubmitLoaderWrapper = styled(CircularProgress)(({ theme }) => ({
  '&.MuiCircularProgress-root': {
    width: `${theme.spacing(1.3)} !important`,
    height: `${theme.spacing(1.3)} !important`,
    color: theme.palette.lightShade.main,
    '& svg': {
      width: `${theme.spacing(1.3)} !important`,
      height: `${theme.spacing(1.3)} !important`,
    },
  },
}));

const DepositWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
}));

export {
  AccountInfoWrapper,
  AppearanceWrapper,
  LinkedAccountsWrapper,
  PasswordResetWrapper,
  VerificationWrapper,
  StatusLoaderWrapper,
  StepsLoaderWrapper,
  SubmitLoaderWrapper,
  DepositWrapper,
};
