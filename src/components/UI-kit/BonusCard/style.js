import { Box, styled } from '@mui/material';

const BonusContentWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .MuiCard-root': {
    backgroundColor: theme.palette.solidColor.dark,
    backgroundImage: 'none',
    border: `1px solid ${ theme.palette.border.light }`,
    borderRadius: theme.spacing(0.75),
    boxShadow: theme.customShadows[ 0 ],
    position: 'relative',
    transition: '300ms all',
    '& .MuiSkeleton-root': {
      width: '100%',
      height: '100%',
      display: 'block',
      position: 'relative',
      '&::before': {
        content: '""',
        display: 'block',
        paddingTop: '48.82%',
      },
    },
    '& .MuiCardContent-root': {
      padding: theme.spacing(0),
      '& .img-box': {
        position: 'relative',
        '&::before': {
          content: '""',
          display: 'block',
          paddingTop: '48.82%',
        },
        '& img': {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          position: 'absolute',
          inset: theme.spacing(0),
        },
      },
      '& .text-box': {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'flex-end',
        flexDirection: 'column',
        gap: theme.spacing(0.875),
        padding: theme.spacing(1.5),
        position: 'absolute',
        inset: theme.spacing(0),
        '& .MuiTypography-subtitle1': {
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(1.5),
          lineHeight: theme.spacing(1.5),
          fontStyle: 'italic',
        },
        '& .MuiTypography-subtitle2': {
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(3.875),
          lineHeight: theme.spacing(3.875),
          fontStyle: 'italic',
        },
      },
    },
    '&:hover': {
      '& .MuiCardContent-root': {},
    },
  },
}));

export default BonusContentWrapper;
