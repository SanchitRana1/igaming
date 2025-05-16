import React from 'react';
import PropTypes from 'prop-types';
import { Breadcrumbs, Link, Typography, Box } from '@mui/material';
import BreadcrumbsWrapper from './style';

const CustomBreadcrumbs = ({ onClick, items, separator, maxItems }) => {
  console.log();

  return (
    <BreadcrumbsWrapper className="custom-breadcrumbs-wrapper">
      <Box className="breadcrumbs-box" onClick={onClick}>
        <Breadcrumbs separator={separator} maxItems={maxItems}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return isLast ? (
              <Typography key={index}>{item.label}</Typography>
            ) : (
              <Link key={index} href={item.href || '#'}>
                {item.label}
              </Link>
            );
          })}
        </Breadcrumbs>
      </Box>
    </BreadcrumbsWrapper>
  );
};

CustomBreadcrumbs.propTypes = {
  onClick: PropTypes.func,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
    })
  ).isRequired,
  separator: PropTypes.node,
  maxItems: PropTypes.number,
};

CustomBreadcrumbs.defaultProps = {
  onClick: () => {},
  separator: '/',
  maxItems: 2,
};

export default CustomBreadcrumbs;
