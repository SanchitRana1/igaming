import React from 'react';
import { useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import useBets from '../hooks/useBets';
import CustomPagination from '../../../../components/Common_UI/CustomPagination/CustomPagination';

const MyBets = ({ page, handlePageChange }) => {
  const { myBets, loading, myBetsTotalPages } = useSelector((state) => state?.casino?.casinoBets);
  const { columns, data } = useBets({ betData: myBets });
  return (
    <>
      <CustomTable stickyHeader columns={columns} data={data} loading={loading} />
      {page && myBetsTotalPages > 0 && (
        <CustomPagination count={myBetsTotalPages || 1} page={page} onChange={handlePageChange} />
      )}
    </>
  );
};

export default MyBets;
