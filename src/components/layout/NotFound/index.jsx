import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PageNotFoundWrapper from './style';

const NotFound = () => (
  <PageNotFoundWrapper>
    <Box className="card">
      <Typography className="error-code">404</Typography>
      <Typography className="title">Page Not Found</Typography>
      <Typography className="desc">Sorry, the page you are looking for does not exist or has been moved.</Typography>

      <Box className="actions">
        <Button component={Link} to="/casino" variant="contained" color="primary" className="btn-primary">
          Back to Home
        </Button>

        <Button component={Link} to="/support" variant="outlined" color="primary" className="btn-secondary">
          Contact Support
        </Button>
      </Box>
    </Box>
  </PageNotFoundWrapper>
);

export default NotFound;
