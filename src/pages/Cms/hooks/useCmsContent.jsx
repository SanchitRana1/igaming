import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getCmsContentStart } from '../../../redux-saga/cms/cms.redux';

const useCmsContent = () => {
  const dispatch = useDispatch();
  const { slug } = useParams();

  const { contentLoading, cmsContent } = useSelector((state) => state.cms);

  useEffect(() => {
    dispatch(
      getCmsContentStart({
        slug,
      })
    );
  }, [dispatch, slug]);

  return {
    contentLoading,
    cmsContent,
  };
};

export default useCmsContent;
