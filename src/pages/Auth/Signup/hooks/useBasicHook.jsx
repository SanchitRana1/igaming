import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBasicFormData } from '@reduxSaga/auth/auth.redux';

const languageOptions = [
  { value: 'english', label: 'English' },
  { value: 'spanish', label: 'Spanish' },
  { value: 'french', label: 'French' },
];

const useBasicHook = () => {
  const dispatch = useDispatch();
  const { basicFormData } = useSelector((state) => state.auth);
  const [selectedValue, setSelectedValue] = useState(languageOptions?.[0]?.value);

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const handleBasicFormData = () => {
    const payload = {
      ...basicFormData,
      selectedLanguage: selectedValue,
    };
    dispatch(setBasicFormData(payload));
  };

  useEffect(
    () => basicFormData?.selectedLanguage && setSelectedValue(basicFormData?.selectedLanguage),
    [basicFormData]
  );

  return {
    languageOptions,
    selectedValue,
    handleSelectChange,
    handleBasicFormData,
  };
};

export default useBasicHook;
