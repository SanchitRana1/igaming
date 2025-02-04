import React from 'react';
import { Button, Grid, Typography } from '@mui/material';
import { ExtraMarketGridWrapper } from './style';

const ExtraMarketGrid = () => (
  <ExtraMarketGridWrapper>
    <Grid className="market-grid-header">
      <Typography variant="caption">F.C Barcelona</Typography>
      <Typography variant="caption">Real Madrid</Typography>
    </Grid>
    <Grid className="market-grid-body">
      <Typography variant="caption">Spread</Typography>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
    </Grid>
    <Grid className="market-grid-body">
      <Typography variant="caption">Total</Typography>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
    </Grid>
    <Grid className="market-grid-body">
      <Typography variant="caption">Money</Typography>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
      <Button>
        <Typography variant="subtitle1">-0.5</Typography>
        <Typography variant="subtitle2">+120</Typography>
      </Button>
    </Grid>
  </ExtraMarketGridWrapper>
);

export default ExtraMarketGrid;
