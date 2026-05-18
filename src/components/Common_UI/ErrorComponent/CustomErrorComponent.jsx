import { Typography } from '@mui/material';
import React from 'react';
import { CustomErrorComponentWrapper } from './style';

const CustomErrorComponent = (props) => {
  const { text } = props;

  return (
    <CustomErrorComponentWrapper>
      {text && (
        <Typography component="p" className="custom-error-message">
          {text}
        </Typography>
      )}
    </CustomErrorComponentWrapper>
  );
};

export default CustomErrorComponent;
