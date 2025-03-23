import { Card, CardContent, Grid, Typography } from '@mui/material';
import React from 'react';

const GetCurrenciesList = ({ currencyOptions, handleCurrency }) => (
  <Grid container spacing={2} justifyContent="center">
    {currencyOptions.map((info, index) => (
      <Grid item xs={12} sm={6} md={4} key={info.value || index}>
        <Card
          sx={{
            backgroundColor: 'rgb(2, 27, 68)',
            textAlign: 'center',
            padding: 2,
            color: '#fff',
            borderRadius: '12px',
            boxShadow: '0px 4px 10px rgb(2, 27, 68)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          }}
          onClick={() => handleCurrency?.(info.value)}
        >
          <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img src={info.icon} alt={info.label} style={{ width: 40, height: 40, marginBottom: 10 }} />
            <Typography variant="subtitle1">{info.label}</Typography>
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

export default GetCurrenciesList;
