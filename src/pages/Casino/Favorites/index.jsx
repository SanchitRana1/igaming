import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import PageHeadingSection from '@component/Common_Sections/PageHeadingSection';
import CustomSearchField from '@component/Common_UI/CustomSearchField';
import CustomGameCard from '@component/Common_UI/CustomGameCard';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ProvidersSliderSection from '@component/Common_Sections/ProvidersSliderSection';
import GamesFilterSection from '@component/Common_Sections/GamesFilterSection';
import useFetchGames from './useFetchGames';
import HeartStrokeIcon from '../../../assets/icons/Heart-Stroke';
// import BetsTableSection from '../BetsTableSection';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';
import ViewAllWrapper from './style';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';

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

const Favorites = () => {
  const { t } = useTranslation();
  const {
    favGames,
    loading,
    // categoryId,
    loadMoreLoading,
    totalCount,
    searchVal,
    count,
    Providers,
    isLoggedIn,
    setSearchVal,
    handleFavouriteGame,
    onGamePlayRedirect,
    handleLoadMore,
    selectedProvider,
    setSelectedProvider,
  } = useFetchGames(t);
  return (
    <ViewAllWrapper className="view-all-wrapper">
      <Box className="view-all-page-wrap">
        <PageHeadingSection pageHeadingText={t('favorites')} pageHeadingIcon={<HeartStrokeIcon />} />

        <Box className="view-all-section">
          <Box className="view-all-wrap">
            <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />
            <GamesFilterSection
              providerFilter={Providers}
              selectedProvider={selectedProvider}
              setSelectedProvider={setSelectedProvider}
            />

            <Box className="games-grid-wrap">
              {loading ? (
                <Box className="game-loader">
                  <ThreeDotLoader />
                </Box>
              ) : favGames?.length > 0 ? (
                <Box className="games-grid-box">
                  {favGames?.map((game, index) => (
                    <motion.div
                      key={game?.casinoGameId || `game-${index}`}
                      initial="initial"
                      animate="animate"
                      variants={cardAnimation}
                      transition={{
                        duration: 0.5,
                        ease: 'easeOut',
                        delay: index * 0.1,
                      }}
                    >
                      <CustomGameCard
                        gameImgSrc={
                          game?.CasinoGame?.thumbnailUrl?.s1 ||
                          game?.CasinoGame?.thumbnailUrl?.s2 ||
                          game?.CasinoGame?.thumbnailUrl?.s3 ||
                          game?.CasinoGame?.thumbnailUrl?.s4 ||
                          game?.CasinoGame?.thumbnailUrl
                        }
                        game={game}
                        handleFavouriteGame={handleFavouriteGame}
                        onGamePlayRedirect={onGamePlayRedirect}
                        isLoggedIn={isLoggedIn}
                      />
                    </motion.div>
                  ))}
                </Box>
              ) : (
                <DataNotFound label="No Favorites" />
              )}

              {favGames?.length > 0 && (
                <Box className="load-more-btn-box">
                  <Typography component="span" className="display-text">
                    {t('displayingGames', { count, totalCount })}
                  </Typography>
                  {count < totalCount && (
                    <CustomButton buttonType="tertiary" onClick={handleLoadMore} disabled={loadMoreLoading}>
                      Load More
                    </CustomButton>
                  )}
                </Box>
              )}
            </Box>

            <ProvidersSliderSection />

            {/* <BetsTableSection /> */}
          </Box>
        </Box>
      </Box>
    </ViewAllWrapper>
  );
};

export default Favorites;
