import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getpromotionsContentStart } from '@reduxSaga/promotions/promotions.redux';

const usePromotionsContent = () => {
  const dispatch = useDispatch();
  const { slug } = useParams();
  const { contentLoading, promotionsContent } = useSelector((state) => state.promotions);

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
  };
};

export default usePromotionsContent;
