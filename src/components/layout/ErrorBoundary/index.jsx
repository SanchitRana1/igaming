import React, { Component } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import ErrorBoundaryWrapper from './style';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.log(error, info);
  }

  render() {
    const { hasError } = this.state;
    const { children } = this.props;

    // const handleReload = () => {
    //   window.location.reload();
    // };

    if (hasError) {
      return (
        <ErrorBoundaryWrapper>
          <Box className="card">
            <Typography className="error-code">500</Typography>
            <Typography className="title">Something Went Wrong</Typography>
            <Typography className="desc">
              An unexpected error occurred. You can reload the page or contact support and we will help you recover your
              session.
            </Typography>

            <Box className="actions">
              <Button
                variant="contained"
                color="primary"
                onClick={() => window.location.reload()}
                className="btn-primary"
              >
                Reload Page
              </Button>

              <Button component={Link} to="/support" variant="outlined" color="primary" className="btn-secondary">
                Contact Support
              </Button>
            </Box>
          </Box>
        </ErrorBoundaryWrapper>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
