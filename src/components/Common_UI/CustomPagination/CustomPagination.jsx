import React from 'react';
import PropTypes from 'prop-types';
import { Pagination } from '@mui/material';
import PaginationWrapper from './style';

const CustomPagination = ({
  count,
  defaultPage,
  siblingCount,
  boundaryCount,
  page,
  onChange,
  disabled,
  showFirstButton,
  showLastButton,
  hidePrevButton,
  hideNextButton,
  renderItem,
}) => {
  console.log();
  if (count <= 1) return null; // 👈 Skip rendering
  return (
    <PaginationWrapper className="custom-pagination-wrapper">
      <Pagination
        count={count}
        defaultPage={defaultPage}
        siblingCount={siblingCount}
        boundaryCount={boundaryCount}
        page={page}
        onChange={onChange}
        disabled={disabled}
        showFirstButton={showFirstButton}
        showLastButton={showLastButton}
        hidePrevButton={hidePrevButton}
        hideNextButton={hideNextButton}
        renderItem={renderItem}
      />
    </PaginationWrapper>
  );
};

CustomPagination.propTypes = {
  count: PropTypes.number.isRequired,
  defaultPage: PropTypes.number,
  siblingCount: PropTypes.number,
  boundaryCount: PropTypes.number,
  page: PropTypes.number,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  showFirstButton: PropTypes.bool,
  showLastButton: PropTypes.bool,
  hidePrevButton: PropTypes.bool,
  hideNextButton: PropTypes.bool,
  renderItem: PropTypes.func,
};

// ✅ Add defaultProps for all non-required props
CustomPagination.defaultProps = {
  defaultPage: 1,
  siblingCount: 1,
  boundaryCount: 1,
  page: undefined,
  onChange: () => {},
  disabled: false,
  showFirstButton: true,
  showLastButton: true,
  hidePrevButton: false,
  hideNextButton: false,
  renderItem: undefined,
};

export default CustomPagination;
