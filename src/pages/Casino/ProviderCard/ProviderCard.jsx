import React from 'react';
import { Box, Card, CardContent } from '@mui/material';
import ProviderCardWrapper from './style';

const ProviderCard = ({ providerImg, providerName }) =>
  providerImg || providerName ? (
    <ProviderCardWrapper>
      <Card>
        <CardContent>
          <Box className="provider-img-box">
            {providerImg ? <img src={providerImg} className="provider-img" alt="" /> : providerName?.en}
          </Box>
        </CardContent>
      </Card>
    </ProviderCardWrapper>
  ) : null;
export default ProviderCard;
