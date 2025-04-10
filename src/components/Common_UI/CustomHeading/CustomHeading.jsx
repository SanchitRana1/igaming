import React from 'react';
import { Typography } from '@mui/material';
import PropTypes from 'prop-types';
import HeadingWrapper from './style';

const CustomHeading = ({ className, headingText }) => {
  console.log();

  return (
    <HeadingWrapper className={`custom-heading-wrapper ${className}`.trim()}>
      {headingText && (
        <Typography variant="h1" className="heading-text">
          {headingText}
        </Typography>
      )}
    </HeadingWrapper>
  );
};

CustomHeading.propTypes = {
  className: PropTypes.string,
  headingText: PropTypes.string.isRequired,
};

CustomHeading.defaultProps = {
  className: '',
};

export default CustomHeading;
