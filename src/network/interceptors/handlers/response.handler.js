const responseSuccessHandler = (response) => {
  const {
    responseType = 'json',
    // successMessage,
  } = response.config || {};
  if (responseType === 'blob') {
    return { file: response.data, headers: response.headers };
  }
  // Open Success Toaster
  // eslint-disable-next-line no-unused-expressions
  // successMessage &&
  // 	openSuccessToaster({ message: getTranslation(successMessage) });
  return response.data.data;
};

export default responseSuccessHandler;
