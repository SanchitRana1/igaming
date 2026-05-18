import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { oddFormateList } from '../constant';
import { setSelectedOddFormate } from '../../../../redux-saga/sportsbook/setting/setting.redux';

const useOddFormatorSelectorHooks = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  // const { isLoggedIn } = useSelector((state) => state.auth);
  const selectedOddFormate = useSelector((state) => state.sportsbook.setting.selectedOddFormate);
  const [expandedPanels, setExpandedPanels] = useState({});

  const oddFormatesOptions = useMemo(() => oddFormateList(t), [t]);

  const handleChange = (panelId) => {
    setExpandedPanels((prev) => ({ ...prev, [panelId]: !prev[panelId] }));
  };

  const formatorChangeHandler = (index) => {
    localStorage.setItem('selectedOddFormate', oddFormatesOptions?.[index]?.value);
    // if (isLoggedIn) {
    //   //   const payload = {
    //   //     locale: languageOptions?.[index]?.name?.toLowerCase(),
    //   //   };
    //   if (window.bt) {
    //     window.bt.kill();
    //   }
    //   //   dispatch(updateLanguageThunk(payload));
    // } else {
    //   dispatch(handleLanguageChange(languageOptions?.[index]?.value?.toLowerCase()));
    //   i18n.changeLanguage(languageOptions?.[index]?.value?.toLowerCase());
    // }

    dispatch(setSelectedOddFormate(oddFormatesOptions?.[index]?.value));
  };
  return { t, expandedPanels, handleChange, oddFormatesOptions, formatorChangeHandler, selectedOddFormate };
};

export default useOddFormatorSelectorHooks;
