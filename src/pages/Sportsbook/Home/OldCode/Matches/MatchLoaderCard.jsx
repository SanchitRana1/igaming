import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  IconButton,
  Skeleton,
  Typography,
} from '@mui/material';
import React from 'react';
import { ArrowDotRightIcon, SignalIcon } from '../../../../assets/icons';
import SportsbookCardWrapper from '../../../../components/UI-kit/SportsbookCard/style';

const MatchLoaderCard = () => (
  <SportsbookCardWrapper>
    <Card>
      <CardHeader
        action={
          <>
            <IconButton disabled>
              <SignalIcon />
            </IconButton>
            <Button disabled endIcon={<ArrowDotRightIcon />}>
              <Skeleton width={10} height={10} />
            </Button>
          </>
        }
        title={<Skeleton style={{ margin: 'auto' }} width={100} height={15} />}
      />
      <CardContent>
        <Box className="opponents-box">
          <Box className="team-box">
            <Box className="team-logo-box">
              <Skeleton variant="rounded" />
            </Box>
            <Typography variant="h6" className="team-name">
              <Skeleton style={{ margin: 'auto' }} width={100} height={15} />
            </Typography>
          </Box>
          <Typography variant="h5" className="vs-text">
            VS
          </Typography>
          <Box className="team-box">
            <Box className="team-logo-box">
              <Skeleton variant="rounded" />
            </Box>
            <Typography variant="h6" className="team-name">
              <Skeleton style={{ margin: 'auto' }} width={100} height={15} />
            </Typography>
          </Box>
        </Box>
      </CardContent>
      <CardActions>
        {[ ...Array(3).keys() ].map((item) => (
          <Button key={item} disabled>
            <Skeleton height={15} />
            <Skeleton height={15} />
          </Button>
        ))}
      </CardActions>
    </Card>
  </SportsbookCardWrapper>
);

export default MatchLoaderCard;
