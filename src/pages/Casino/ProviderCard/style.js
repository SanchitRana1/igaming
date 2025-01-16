import { Box, styled } from '@mui/material';

const ProviderCardWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .MuiCard-root': {
    backgroundColor: theme.palette.solidColor.solidColor_01,
    backgroundImage: 'none',
    border: `1px solid ${ theme.palette.border.border_02 }`,
    borderRadius: theme.spacing(0.438),
    boxShadow: theme.customShadows[ 0 ],
    transition: '300ms all',
    '& .MuiCardContent-root': {
      padding: theme.spacing(0),
      position: 'relative',
      '& .provider-img-box': {
        width: '100%',
        aspectRatio: '2/1',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        '& img': {
          width: `75%`,
          height: `75%`,
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },
    },
    '&:hover': {
      transform: `translateY(${ theme.spacing(-0.625) })`,
    },
  },
}));

export default ProviderCardWrapper;
