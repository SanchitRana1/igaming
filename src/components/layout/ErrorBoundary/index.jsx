import React, { Component } from 'react';
import { Box, Typography } from '@mui/material';
import ErrorBoundaryWrapper from './style';
import { CustomSkewMainButton } from '../../common-ui/CustomButtons/CustomButton';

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

    const handleReload = () => {
      window.location.reload();
    };

    if (hasError) {
      return (
        <ErrorBoundaryWrapper>
          <Typography variant="h3">Something went Wrong</Typography>
          <Box className="content">
            <CustomSkewMainButton onClick={handleReload}>Reload</CustomSkewMainButton>
          </Box>
        </ErrorBoundaryWrapper>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
