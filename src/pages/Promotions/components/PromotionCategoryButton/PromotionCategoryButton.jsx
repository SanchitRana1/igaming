import React from 'react';
import { Box, Typography } from '@mui/material';
import PromotionCategoryButtonWrapper from './style';
import ChevronRightIcon from '../../../../assets/icons/Chevron-Right';

const PromotionCategoryButton = ({
  className = '',
  categoryId,
  categoryImg,
  categoryText,
  handleCategory,
  ...props
}) => {
  console.log();

  return (
    <PromotionCategoryButtonWrapper
      className={`promotion-category-button ${className}`}
      {...props}
      onClick={() => handleCategory(categoryId)}
    >
      <Box className="img-box">
        <img src={categoryImg} alt={categoryText} />
      </Box>
      <Typography component="span" className="text">
        {categoryText}
        <ChevronRightIcon />
      </Typography>
    </PromotionCategoryButtonWrapper>
  );
};

export default PromotionCategoryButton;
