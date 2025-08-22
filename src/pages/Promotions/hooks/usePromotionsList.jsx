import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getpromotionsListStart } from '@reduxSaga/promotions/promotions.redux';

const usePromotionsList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { contentLoading, promotionsContent, allpromotions, count, loading } = useSelector((state) => state.promotions);
  const itemsPerPage = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const [categoryId, setcategoryId] = useState('');

  const totalPages = Math.ceil((count || 0) / itemsPerPage);

  useEffect(() => {
    dispatch(
      getpromotionsListStart({
        page: currentPage,
        limit: itemsPerPage,
        ...(categoryId !== 0 && { pageType: categoryId }),
      })
    );
  }, [currentPage, itemsPerPage, categoryId]);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < count) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePromotionEvent = (slugUrl) => {
    // console.log(slugUrl);
    navigate(slugUrl);
  };

  const handleCategory = (id) => {
    setcategoryId(id);
  };

  return {
    contentLoading,
    promotionsContent,
    allpromotions,
    loading,
    count,
    currentPage,
    totalPages,
    handlePromotionEvent,
    handlePreviousPage,
    handleNextPage,
    handleCategory,
  };
};

export default usePromotionsList;
