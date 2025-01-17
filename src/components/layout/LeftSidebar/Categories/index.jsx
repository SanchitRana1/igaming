/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import { Accordion, AccordionSummary, Box, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import i18next from 'i18next';
import {
  SlotsIcon,
  NewIcon,
  // RouletteIcon,
  // CardsIcon,
  CrashIcon,
  RouletteIcon,
  CardsIcon,
  LotteryIcon,
  CasualIcon,
  CrapsIcon,
  MinesIcon,
} from '../../../../assets/icons';

// const categoriesIcon = {
//   1: <SlotsIcon />,
//   2: <RouletteIcon />,
//   3: <NewIcon />,
//   4: <NewIcon />,
//   5: <CardsIcon />,
//   6: <LotteryIcon />,
//   7: <CrashIcon />,
//   8: <NewIcon />,
// };

const subCategoryIcon = {
  1: <SlotsIcon />,
  2: <RouletteIcon />,
  3: <CasualIcon />,
  4: <CrapsIcon />,
  5: <CardsIcon />,
  6: <LotteryIcon />,
  7: <CrashIcon />,
  8: <MinesIcon />,
};

const Categories = ({ handleNavigate }) => {
  const categories = useSelector((state) => state.casino.category.categories);

  return categories?.length
    ? categories?.map((category) =>
        category?.gameSubCategories?.map((subCategory) => (
          <Accordion key={subCategory?.gameSubCategoryId} onClick={handleNavigate}>
            <AccordionSummary>
              <Link to={`/casino/${subCategory?.name?.en}/${subCategory?.gameSubCategoryId}`} className="sub-item-link">
                <Box className="icon-box">{subCategoryIcon?.[subCategory?.gameSubCategoryId] || <NewIcon />}</Box>
                <Typography variant="caption" className="text">
                  {subCategory?.name?.[i18next?.language]}
                </Typography>
              </Link>
            </AccordionSummary>
          </Accordion>
        ))
      )
    : '';
};

export default Categories;
