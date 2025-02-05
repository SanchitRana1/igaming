import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getCmsContentStart } from '../../../../redux-saga/cms/cms.redux';
import { getCmsData } from '../../../../helpers/helper';
import CMSWrapper from './style';
// import CustomLoader from '../../../common-ui/Loader/CustomLoader';

const CmsContent = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { contentLoading, cmsContent } = useSelector((state) => state.cms);

  useEffect(() => {
    dispatch(getCmsContentStart({ pageId: Number(id) }));
  }, [dispatch, id]);

  return (
    <CMSWrapper>
      {contentLoading ? null : (
        // <CustomLoader />
        <>{getCmsData(cmsContent?.content?.en)}</>
      )}
    </CMSWrapper>
  );
};

export default CmsContent;
