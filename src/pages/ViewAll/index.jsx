import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import ViewAllWrapper from './style';
import PageHeadingSection from '../../components/Common_Sections/PageHeadingSection';
import viewAllPageTextContent from './constant';
import CustomSearchField from '../../components/Common_UI/CustomSearchField';
import CustomGameCard from '../../components/Common_UI/CustomGameCard';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';
import BetsTableSection from '../../components/Common_Sections/BetsTableSection';
import ProvidersSliderSection from '../../components/Common_Sections/ProvidersSliderSection';
import GamesFilterSection from '../../components/Common_Sections/GamesFilterSection';

const cardAnimation = {
  initial: {
    opacity: 0,
    x: '-100vw',
    y: '100%',
    scale: 0,
  },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  },
};

const ViewAll = () => {
  const imgPath = '/assets/images/stock-images/';

  const gameCards = Array.from({ length: 7 }, (_, index) => (
    <motion.div
      key={index}
      initial="initial"
      animate="animate"
      variants={cardAnimation}
      transition={{
        duration: 0.5,
        ease: 'easeOut',
        delay: index * 0.1,
      }}
    >
      <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-0${index + 1}.webp`} />
    </motion.div>
  ));

  return (
    <ViewAllWrapper>
      <Box className="view-all-page-wrap">
        <PageHeadingSection
          pageHeadingText={viewAllPageTextContent.pageHeadingText}
          pageHeadingIcon={viewAllPageTextContent.pageHeadingIcon}
        />

        <Box className="view-all-section">
          <Box className="view-all-wrap">
            <CustomSearchField />
            <GamesFilterSection />

            <Box className="games-grid-wrap">
              <Box className="games-grid-box">{gameCards}</Box>

              <Box className="load-more-btn-box">
                <Typography component="span" className="display-text">
                  {viewAllPageTextContent.displayText}
                </Typography>
                <CustomButton buttonType="tertiary">{viewAllPageTextContent.loadMoreBtnText}</CustomButton>
              </Box>
            </Box>

            <ProvidersSliderSection />

            <BetsTableSection />
          </Box>
        </Box>
      </Box>
    </ViewAllWrapper>
  );
};

export default ViewAll;
