import { Box, styled } from '@mui/material';

const GameCardWrapper = styled(Box)(({ theme }) => ({
  "&.game-card": {
    margin: theme.spacing(0)
  }
}));

export default GameCardWrapper;
