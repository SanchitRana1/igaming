const useForgetPasswordHooks = () => {
  const handleForgetPasswordSubmit = (values) => {
    console.log(values);
  };

  return {
    handleForgetPasswordSubmit,
  };
};

export default useForgetPasswordHooks;
