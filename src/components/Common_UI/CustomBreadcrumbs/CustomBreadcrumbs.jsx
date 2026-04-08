import React from 'react';
import PropTypes from 'prop-types';
import { Breadcrumbs, Typography, Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import BreadcrumbsWrapper from './style';

const CustomBreadcrumbs = ({ onClick, items, separator, maxItems, allowLast, mobileOnly }) => (
  <BreadcrumbsWrapper className={`custom-breadcrumbs-wrapper${mobileOnly ? ' mobile-only' : ''}`}>
    <Box className="breadcrumbs-box" onClick={onClick}>
      <Breadcrumbs separator={separator} maxItems={maxItems}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return isLast && !allowLast ? (
            <Typography key={index} color="text.primary">
              {item.label}
            </Typography>
          ) : (
            <NavLink key={index} to={item.href || '#'} style={{ textDecoration: 'none', color: 'inherit' }}>
              {item.label}
            </NavLink>
          );
        })}
      </Breadcrumbs>
    </Box>
  </BreadcrumbsWrapper>
);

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
  mobileOnly: PropTypes.bool,
};

CustomBreadcrumbs.defaultProps = {
  onClick: () => {},
  separator: '/',
  maxItems: 2,
  mobileOnly: false,
};

export default CustomBreadcrumbs;
