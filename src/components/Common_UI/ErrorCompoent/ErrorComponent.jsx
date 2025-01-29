import React from 'react';
import { ErrorMessage, useFormikContext } from 'formik';

const ErrorComponent = ({ name }) => {
  const formik = useFormikContext();
  if (!formik || !name) return null;
  return <ErrorMessage component="div" style={{ color: 'red' }} name={name} className="error-message" />;
};

export default ErrorComponent;
