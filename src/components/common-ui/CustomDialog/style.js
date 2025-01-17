import { Dialog, styled } from '@mui/material';

const CustomDialogWrapper = styled(Dialog)(({ theme }) => ({
  '& .MuiBackdrop-root': {
    backgroundColor: theme.palette.darkShade.dark_08,
  },
  '& .MuiDialog-paper': {
    width: '100%',
    maxWidth: theme.spacing(50.875),
    maxHeight: `calc(100% - ${ theme.spacing(4) })`,
    backgroundColor: theme.palette.solidColor.dark,
    borderRadius: theme.spacing(0),
    backgroundImage: 'none',
    margin: theme.spacing(2),
    '& .dialog-close-btn': {
      zIndex: '2',
      padding: theme.spacing(0.5),
      position: 'absolute',
      top: theme.spacing(0),
      right: theme.spacing(0),
      transition: '300ms all',
      '& svg': {
        width: theme.spacing(1),
        height: theme.spacing(1),
        fill: theme.palette.typographyText.textMain,
        transition: '300ms all',
      },
      '&:hover': {
        '& svg': {
          fill: theme.palette.typographyText.textActive,
        },
      },
    },
    '& .MuiDialogContent-root': {
      padding: theme.spacing(0),
      '&::-webkit-scrollbar': {
        width: theme.spacing(0),
        height: theme.spacing(0),
      },
      '& .content-wrap': {
        height: '100%',
        padding: theme.spacing(2.75, 3, 3),
      },
      '& .dialog-title': {
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(2),
        fontWeight: '700',
        lineHeight: theme.spacing(2.6),
        textTransform: 'uppercase',
        textAlign: 'center',
        marginBottom: theme.spacing(2.438),
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .MuiDialog-paper': {
      width: '100%',
      maxWidth: theme.spacing(26.25),
      '& .MuiDialogContent-root': {
        '& .content-wrap': {
          height: '100%',
          padding: theme.spacing(2),
        },
        '& .dialog-title': {
          fontSize: theme.spacing(1.25),
          lineHeight: theme.spacing(1.875),
          textAlign: 'left',
          marginBottom: theme.spacing(1.5),
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .MuiDialog-paper': {
      margin: theme.spacing(1),
    },
  },
}));

export default CustomDialogWrapper;
