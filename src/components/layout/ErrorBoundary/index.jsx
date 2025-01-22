import React, { Component } from 'react';
import { Typography } from '@mui/material';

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
      return <Typography variant="h3">Something went Wrong</Typography>;
    }

    return children;
  }
}

export default ErrorBoundary;
