import React from 'react';
import { Card, CardContent, List, ListItem, ListItemText, SvgIcon, Typography } from '@mui/material';
import { MatchCardWrapper } from './style';
import { LiveTextIcon } from '../../../../assets/icons';

const MatchCard = () => (
  <MatchCardWrapper>
    <Card>
      <CardContent>
        <SvgIcon component="div" className="live-match">
          <LiveTextIcon />
        </SvgIcon>
        <Typography variant="h6">1st half / 14’</Typography>
        <List>
          <ListItem>
            <ListItemText primary="0" secondary="F.C Barcelona" />
          </ListItem>
          <ListItem>
            <ListItemText primary="1" secondary="Real Madrid" />
          </ListItem>
        </List>
      </CardContent>
    </Card>
  </MatchCardWrapper>
);

export default MatchCard;
