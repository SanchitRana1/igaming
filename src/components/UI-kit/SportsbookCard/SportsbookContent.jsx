import React from 'react';
import { Box, Button, CardActions, CardContent, CardHeader, IconButton, Typography } from '@mui/material';
import { ArrowDotRightIcon, SignalIcon } from '../../../assets/icons';

const SportsbookContent = () => (
  // {
  // gameImg,
  // gameId,
  // navigateToGame
  // }
  <>
    <CardHeader
      action={
        <>
          <IconButton>
            <SignalIcon />
          </IconButton>
          <Button endIcon={<ArrowDotRightIcon />}>+32</Button>
        </>
      }
      title="feb 11, 18:00"
    />
    <CardContent>
      <Box className="opponents-box">
        <Box className="team-box">
          <Box className="team-logo-box">
            <img src="/assets/images/stock-images/real-madrid.png" alt="Team Logo" />
          </Box>
          <Typography variant="h6" className="team-name">
            Real Madrid
          </Typography>
        </Box>
        <Typography variant="h5" className="vs-text">
          VS
        </Typography>
        <Box className="team-box">
          <Box className="team-logo-box">
            <img src="/assets/images/stock-images/fc-barcelona.png" alt="Team Logo" />
          </Box>
          <Typography variant="h6" className="team-name">
            F.C Barcelona
          </Typography>
        </Box>
      </Box>
    </CardContent>
    <CardActions>
      <Button className="selected">
        <Typography variant="subtitle1">1</Typography>
        <Typography variant="subtitle2">1.75</Typography>
      </Button>
      <Button>
        <Typography variant="subtitle1">Draw</Typography>
        <Typography variant="subtitle2">1.31</Typography>
      </Button>
      <Button>
        <Typography variant="subtitle1">2</Typography>
        <Typography variant="subtitle2">1.56</Typography>
      </Button>
    </CardActions>
  </>
);

export default SportsbookContent;
