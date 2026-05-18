import React from 'react';
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import SectionHeadingWrapper from './style';

const CustomSectionHeading = ({ className, headingIcon, headingText }) => {
  console.log();

  return (
    <SectionHeadingWrapper className={`custom-section-heading-wrapper ${className}`.trim()}>
      {headingIcon && <Box className="icon-box">{headingIcon}</Box>}
      {headingText && (
        <Typography variant="h2" className="text">
          {headingText}
        </Typography>
      )}
    </SectionHeadingWrapper>
  );
};

CustomSectionHeading.propTypes = {
  className: PropTypes.string,
  headingIcon: PropTypes.node,
  headingText: PropTypes.string.isRequired,
};

CustomSectionHeading.defaultProps = {
  className: '',
  headingIcon: null,
};

export default CustomSectionHeading;
