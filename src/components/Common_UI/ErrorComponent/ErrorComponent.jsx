import React from 'react';
import { ErrorMessage, useFormikContext } from 'formik';
import { ErrorComponentWrapper } from './style';

const ErrorComponent = ({ name }) => {
  const formik = useFormikContext();
  if (!formik || !name) return null;
  return (
    <ErrorComponentWrapper>
      <ErrorMessage component="p" name={name} className="error-message" />
    </ErrorComponentWrapper>
  );
};

export default ErrorComponent;
