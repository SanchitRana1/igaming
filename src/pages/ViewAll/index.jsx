import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import ViewAllWrapper from './style';
import PageHeadingSection from '../../components/Common_Sections/PageHeadingSection';
import CustomSearchField from '../../components/Common_UI/CustomSearchField';
import CustomGameCard from '../../components/Common_UI/CustomGameCard';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';
import BetsTableSection from '../../components/Common_Sections/BetsTableSection';
import ProvidersSliderSection from '../../components/Common_Sections/ProvidersSliderSection';
import GamesFilterSection from '../../components/Common_Sections/GamesFilterSection';
import useFetchGames from './useFetchGames';
import categoryIcons from './constant';
import { formatName } from '../../helpers/helper';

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
  const { t } = useTranslation();
  const {
    categoriesGames,
    loading,
    categoryId,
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
        <PageHeadingSection
          pageHeadingText={(categoriesGames?.length > 0 && formatName(categoriesGames[0].GameCategory?.name.en)) || ''}
          pageHeadingIcon={categoryIcons[categoryId] || categoryIcons[0]}
        />

        <Box className="view-all-section">
          <Box className="view-all-wrap">
            <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />
            <GamesFilterSection
              providerFilter={Providers}
              selectedProvider={selectedProvider}
              setSelectedProvider={setSelectedProvider}
            />

            <Box className="games-grid-wrap">
              <Box className="games-grid-box">
                {loading
                  ? null
                  : // gamesLoader
                    categoriesGames?.length
                    ? categoriesGames?.map((game, index) => (
                        <motion.div
                          key={game.casinoGameId || `game-${index}`}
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
                            gameImgSrc={game?.thumbnailUrl?.s1 || game?.thumbnailUrl}
                            game={game}
                            handleFavouriteGame={handleFavouriteGame}
                            onGamePlayRedirect={onGamePlayRedirect}
                            isLoggedIn={isLoggedIn}
                          />
                        </motion.div>
                      ))
                    : null}
              </Box>

              <Box className="load-more-btn-box">
                <Typography component="span" className="display-text">
                  {`Displaying ${count} of ${totalCount} games`}
                </Typography>
                <CustomButton buttonType="tertiary" onClick={handleLoadMore} disabled={loadMoreLoading}>
                  Load More
                </CustomButton>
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
