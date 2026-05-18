import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import GetCurrenciesListWrapper from './style';

const GetCurrenciesList = ({ currencyOptions, handleCurrency }) => {
  console.log();

  return (
    <GetCurrenciesListWrapper className="get-currencies-list-wrapper">
      <Box className="get-currencies-list-grid">
        {currencyOptions.map((info, index) => (
          <React.Fragment key={info.value || index}>
            <Card className="currency-card" onClick={() => handleCurrency?.(info.value)}>
              <CardContent className="currency-card-body">
                <Box className="img-box">
                  <img src={info.icon} alt={info.label} />
                </Box>
                <Typography variant="h6" className="currency-name-text">
                  {info.label}
                </Typography>
              </CardContent>
            </Card>
          </React.Fragment>
        ))}
      </Box>
    </GetCurrenciesListWrapper>
  );
};

export default GetCurrenciesList;
