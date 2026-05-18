import React from 'react';
import PropTypes from 'prop-types';
import { Breadcrumbs, Typography, Box } from '@mui/material';
import { NavLink, useInRouterContext } from 'react-router-dom';
import BreadcrumbsWrapper from './style';

const CustomBreadcrumbs = ({
  onClick = () => {},
  items = [],
  separator = '/',
  maxItems = 2,
  allowLast = false,
  mobileOnly = false,
}) => {
  const inRouter = useInRouterContext();

  return (
    <BreadcrumbsWrapper className={`custom-breadcrumbs-wrapper${mobileOnly ? ' mobile-only' : ''}`}>
      <Box className="breadcrumbs-box" onClick={onClick}>
        <Breadcrumbs separator={separator} maxItems={maxItems}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const isLink = Boolean(item.href) && inRouter;

            if (isLast && !allowLast) {
              return (
                <Typography key={index} color="text.primary" component="span">
                  {item.label}
                </Typography>
              );
            }

            return isLink ? (
              <NavLink key={index} to={item.href} style={{ textDecoration: 'none', color: 'inherit' }}>
                {item.label}
              </NavLink>
            ) : (
              <Typography key={index} color="text.primary" component="span">
                {item.label}
              </Typography>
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
  allowLast: PropTypes.bool,
  mobileOnly: PropTypes.bool,
};

CustomBreadcrumbs.defaultProps = {
  onClick: () => {},
  separator: '/',
  maxItems: 2,
  allowLast: false,
  mobileOnly: false,
};

export default CustomBreadcrumbs;
