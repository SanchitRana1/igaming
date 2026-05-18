import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getpromotionsContentStart } from '@reduxSaga/promotions/promotions.redux';
import dayjs from 'dayjs';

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

  const formattedDate = (matchDate) => {
    const match = dayjs(matchDate);
    const base = match.format('MMM DD, hh:mm A');
    return base;
  };

  return {
    contentLoading,
    promotionsContent,
    formattedDate,
  };
};

export default usePromotionsContent;
