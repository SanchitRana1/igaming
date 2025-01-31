import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { handleLanguageChange, setSelectedLanguageIndex } from '../../../../redux-saga/user/user.redux';
import { languageList } from '../constant';

const useLanguageSelectorHooks = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { selectedLanguageIndex } = useSelector((state) => state.user);
  const [expandedPanels, setExpandedPanels] = useState({});
  const languageOptions = useMemo(() => languageList(t), [languageList, t]);
  const handleChange = (panelId) => {
    setExpandedPanels((prev) => ({ ...prev, [panelId]: !prev[panelId] }));
  };

  const languageChangeHandler = (index) => {
    dispatch(setSelectedLanguageIndex(index));
    localStorage.setItem('selectedLanguageIndex', JSON.stringify(index));
    if (isLoggedIn) {
      //   const payload = {
      //     locale: languageOptions?.[index]?.name?.toLowerCase(),
      //   };
      if (window.bt) {
        window.bt.kill();
      }
      //   dispatch(updateLanguageThunk(payload));
    } else {
      dispatch(handleLanguageChange(languageOptions?.[index]?.value?.toLowerCase()));
      i18n.changeLanguage(languageOptions?.[index]?.value?.toLowerCase());
    }
  };

  return { t, expandedPanels, handleChange, languageOptions, languageChangeHandler, selectedLanguageIndex };
};

export default useLanguageSelectorHooks;
