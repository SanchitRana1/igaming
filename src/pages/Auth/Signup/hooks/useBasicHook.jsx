import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBasicFormData } from '../../../../redux-saga/auth/auth.redux';

const languageOptions = [
  { value: 'english', label: 'English' },
  { value: 'spanish', label: 'Spanish' },
  { value: 'french', label: 'French' },
];

const useBasicHook = () => {
  const dispatch = useDispatch();
  const { basicFormData } = useSelector((state) => state.auth);
  const [selectedValue, setSelectedValue] = useState(languageOptions?.[0]?.value);
  const [captcha, setCaptcha] = useState(null);
  const [error, setError] = useState({
    captchaError: false,
  });
  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  console.log('captcha', selectedValue, '\n', captcha);

  const handleBasicFormData = () => {
    const payload = {
      ...basicFormData,
      selectedLanguage: selectedValue,
      captcha,
    };
    dispatch(setBasicFormData(payload));
  };

  useEffect(() => {
    if (captcha) {
      setError({ ...error, captchaError: false });
    }
  }, [captcha]);
  return {
    languageOptions,
    selectedValue,
    handleSelectChange,
    captcha,
    setCaptcha,
    error,
    setError,
    handleBasicFormData,
  };
};

export default useBasicHook;
