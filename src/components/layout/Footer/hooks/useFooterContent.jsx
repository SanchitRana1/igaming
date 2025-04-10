import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import _ from 'lodash';
import { getCmsListStart } from '@reduxSaga/cms/cms.redux';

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

  const footerContent = allCms?.find((data) => data?.title === 'Footers');

  console.log(footerContent);

  useEffect(() => {
    dispatch(getCmsListStart());
  }, [dispatch]);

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
