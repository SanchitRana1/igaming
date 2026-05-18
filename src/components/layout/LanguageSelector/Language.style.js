import { styled } from '@mui/material/styles';

const LanguageSelectorContainer = styled('div')(({ theme }) => ({
  '& .MuiList-padding': {
    background: '#0E1418 !important',
    borderRadius: '4px !important',
    padding: '0px 0px !important',
  },
  '& .MuiButtonBase-root': {
    padding: '6px 4.32px 6px 4.32px !important',
    [theme.breakpoints.down('600')]: {
      padding: '3.5px 4.32px 3.5px 4.32px !important',
    },
    '& .MuiTypography-root': {
      display: 'flex',
      padding: '0.1rem 0',
      [theme.breakpoints.down('sm')]: {
        fontSize: '10px',
        alignItems: 'center',
      },
    },
    [theme.breakpoints.down('sm')]: {
      paddingTop: '0px',
      paddingBottom: '0px',
    },
  },
  '& .MuiMenu-list, & .MuiList-root': {
    background: '#0E1418 !important',
    borderRadius: '4px !important',
    padding: '0px 0px !important',
  },
  '& .selected-dropdown': {
    [theme.breakpoints.down('sm')]: {
      margin: '0',
    },
    '& svg': {
      [theme.breakpoints.down('md')]: {
        paddingLeft: '4px',
      },
      [theme.breakpoints.down('400')]: {
        width: '17px',
        height: '17px',
      },
    },
  },
  '& .dropDown-Icon': {
    fill: 'white',
  },
}));

export default LanguageSelectorContainer;
