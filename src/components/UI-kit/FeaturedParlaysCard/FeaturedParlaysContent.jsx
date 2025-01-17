import React from 'react';
import {
  Avatar,
  Button,
  CardActions,
  CardContent,
  CardHeader,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from '@mui/material';
import { ArrowDotRightIcon, SignalIcon } from '../../../assets/icons';

const FeaturedParlaysContent = () => (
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
      title="Parlay"
    />
    <CardContent>
      <List>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <img src="/assets/images/stock-images/real-madrid.png" alt="Team Logo" />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Real Madrid" secondary="+130" />
        </ListItem>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <img src="/assets/images/stock-images/fc-barcelona.png" alt="Team Logo" />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Real Madrid" secondary="+130" />
        </ListItem>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <img src="/assets/images/stock-images/real-madrid.png" alt="Team Logo" />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Real Madrid" secondary="+130" />
        </ListItem>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <img src="/assets/images/stock-images/fc-barcelona.png" alt="Team Logo" />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Real Madrid" secondary="+130" />
        </ListItem>
      </List>
    </CardContent>
    <CardActions>
      <Button>
        <Typography variant="subtitle2">+350</Typography>
      </Button>
    </CardActions>
  </>
);

export default FeaturedParlaysContent;
