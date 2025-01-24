import { useState } from 'react';

const useLanguageHook = () => {
  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
  ];

  const [selectedValue, setSelectedValue] = useState(languageOptions?.[0]?.value);

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return {
    languageOptions,
    selectedValue,
    handleSelectChange,
  };
};

export default useLanguageHook;
