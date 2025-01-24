import React from 'react';
import { ErrorMessage } from 'formik';

const ErrorComponent = (props) => {
  const { name } = props;
  return name ? <ErrorMessage component="div" style={{ color: 'red' }} name={name} className="error-message" /> : '';
};
ErrorComponent.defaultProps = {
  name: '',
};
export default ErrorComponent;
