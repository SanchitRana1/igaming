import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getpromotionsContentStart, getpromotionsListStart } from '@reduxSaga/promotions/promotions.redux';

const usePromotionsContent = () => {
  const dispatch = useDispatch();
  const { slug } = useParams();

  const { contentLoading, promotionsContent, allpromotions, loading } = useSelector((state) => state.promotions);

  useEffect(() => {
    dispatch(
      getpromotionsListStart({
        slug,
      })
    );
  }, []);

  useEffect(() => {
    dispatch(
      getpromotionsContentStart({
        slug,
      })
    );
  }, [dispatch, slug]);

  return {
    contentLoading,
    promotionsContent,
    allpromotions,
    loading,
  };
};

export default usePromotionsContent;
