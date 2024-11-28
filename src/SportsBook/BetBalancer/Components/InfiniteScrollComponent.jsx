/* eslint-disable react/forbid-prop-types */
/* eslint-disable react/require-default-props */
/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import PropTypes from 'prop-types';
import Loader from 'components/ui-kit/Loader/index';

const InfiniteScrollComponent = ({
	fetchData,
	className,
	hasMore,
	length,
	children,
	limit,
	page,
	totalPages,
}) => (
	<InfiniteScroll
		className={className}
		dataLength={length || limit}
		next={fetchData}
		hasMore={page < totalPages && hasMore}
		loader={
			<div className="d-flex justify-content-center">
				<Loader variant="content" />
			</div>
		}
	>
		{children}
	</InfiniteScroll>
);
InfiniteScrollComponent.propTypes = {
	className: PropTypes.string,
	fetchData: PropTypes.func,
	hasMore: PropTypes.bool,
	length: PropTypes.number,
	children: PropTypes.node,
	limit: PropTypes.number,
	page: PropTypes.number,
	totalPages: PropTypes.number,
};

export default InfiniteScrollComponent;
