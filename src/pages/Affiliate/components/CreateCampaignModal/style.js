import { Box, styled } from '@mui/material';

const CreateCampaignModalWrapper = styled(Box)(({ theme }) => ({
  '.modal-btn-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end',
  },

  [theme.breakpoints.down('md')]: {
    width: '100%',
  },
}));

export default CreateCampaignModalWrapper;
