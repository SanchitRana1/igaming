import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import _, { isObject } from 'lodash';
import { getCmsListStart } from '@reduxSaga/cms/cms.redux';
import config from '@config/app.config';
import i18next from 'i18next';

// Mapping for renaming pageType
const pageTypeMap = {
  Sports: 'AWARENESS',
  Casino: 'EXPLORE',
  Support: 'INFORMATION',
  Community: 'HOW TO',
  AboutUs: 'ABOUT US',
};

const useFooterContent = () => {
  const dispatch = useDispatch();

  const { allCms } = useSelector((state) => state.cms);

  const footerContent = allCms?.find((data) =>
    isObject(data?.title) ? data?.title?.[i18next?.language] === 'Footers' : data?.title === 'Footers'
  );

  useEffect(() => {
    dispatch(getCmsListStart());
  }, [dispatch]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = config.licenseUrl;
    script.async = true;
    script.type = 'text/javascript';
    document.body.appendChild(script);
    script.onload = () => {
      if (window?.config?.licenseKey) {
        window.config.licenseKey.init();
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const FormattedCms = useMemo(() => {
    const groupedData = _.groupBy(allCms, 'pageType');
    const transformedArray = Object.entries(groupedData).map(([key, items]) => ({
      category: pageTypeMap[key] || key.toUpperCase(), // Rename category using mapping or default to uppercase
      items: items.filter((item) => item.footerDisplay).map((item) => ({ ...item })), // Keep items as is
    }));
    return transformedArray;
  }, [allCms]);
  return {
    allCms,
    FormattedCms,
    footerContent,
  };
};

export default useFooterContent;
