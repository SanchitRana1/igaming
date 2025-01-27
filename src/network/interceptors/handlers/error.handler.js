export const errorHandler = (error) => {
  if (error?.response?.status === 401) {
    localStorage.setItem('unAuthorized', error?.response?.status);
    window.dispatchEvent(new Event('unauthorizedError'));
  }
  return Promise.reject(error?.response?.data?.errors || error?.response?.data || error?.response || error);
};

export default errorHandler;
