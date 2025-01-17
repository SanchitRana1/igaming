import { Box, styled } from '@mui/material';

const DatePickerWrapper = styled(Box)(({ theme }) => ({
  '& .MuiStack-root': {
    padding: theme.spacing(0),
    '& .MuiFormControl-root': {
      width: '100%',
      minWidth: 'unset',
      '& .MuiInputBase-root': {
        backgroundColor: theme.palette.formInput.main,
        borderRadius: theme.spacing(0.25),
        '& .MuiInputBase-input': {
          height: theme.spacing(1.25),
          fontFamily: 'Aeonik-Regular',
          fontSize: theme.spacing(0.875),
          padding: theme.spacing(1.5, 1, 0.5, 1),
          '&::placeholder': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.formInput.contrastPlaceholder,
            fontSize: theme.spacing(1),
            fontWeight: '500',
            lineHeight: theme.spacing(1.2),
            opacity: '1',
          },
          '&:-webkit-autofill': {
            backgroundColor: `${ theme.palette.formInput.transparent } !important`,
            boxShadow: theme.customShadows[ 1 ],
          },
        },
        '& .MuiInputAdornment-root': {
          '& .MuiButtonBase-root': {
            padding: theme.spacing(0.375),
            '& svg': {
              fill: theme.palette.formInput.contrastPlaceholder,
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
          },
        },
        '& .MuiOutlinedInput-notchedOutline': {
          borderWidth: '1px',
          borderColor: theme.palette.formInput.borderMain,
          inset: theme.spacing(0),
          '& legend': {
            display: 'none',
          },
        },
        '&:hover': {
          backgroundColor: theme.palette.formInput.main,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.formInput.borderLight,
          },
        },
        '&.Mui-focused': {
          backgroundColor: theme.palette.formInput.dark,
          '& .MuiInputBase-input': {
            '&::placeholder': {
              color: theme.palette.formInput.contrastTextMain,
              opacity: '1',
            },
          },
          '& .MuiInputAdornment-root': {
            '& .MuiButtonBase-root': {
              '& svg': {
                fill: theme.palette.formInput.contrastTextMain,
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.formInput.borderDark,
          },
        },
        '&.Mui-error': {
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.danger.main,
          },
        },
      },
      '& .MuiInputLabel-root': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.formInput.contrastPlaceholder,
        fontSize: theme.spacing(1),
        fontWeight: '500',
        lineHeight: theme.spacing(1.2),
        transform: `translate(${ theme.spacing(1) }, ${ theme.spacing(1.125) }) scale(1)`,
        '&.Mui-focused': {
          fontWeight: '500 !important',
          color: theme.palette.formInput.contrastTextMain,
        },
        '&.Mui-error': {
          color: theme.palette.danger.main,
        },
        '&.MuiInputLabel-shrink': {
          fontWeight: 'bold',
          letterSpacing: theme.spacing(0.031),
          transform: `translate(${ theme.spacing(1) }, ${ theme.spacing(0.5) }) scale(0.65)`,
        },
      },
    },
  },
}));

export default DatePickerWrapper;
