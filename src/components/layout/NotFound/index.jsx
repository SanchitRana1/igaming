import React from 'react';
import { Box } from '@mui/material';
import { Link } from 'react-router-dom';
import PageNotFoundWrapper from './style';

const NotFound = () => (
  <PageNotFoundWrapper>
    <Box className="loader-box">
      <h1>Page not Found</h1>
    </Box>
    <Link to="/casino">Back to Home</Link>
  </PageNotFoundWrapper>
);

export default NotFound;
