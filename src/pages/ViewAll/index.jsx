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
import { formatName } from '@helpers/helper';
// import BetsTableSection from '../Casino/BetsTableSection';
import useFetchGames from './useFetchGames';
import categoryIcons from './constant';
// Static_live_casino_cards
import { liveGamesSliderCards, BetskiOriginalCards } from '../Casino/Home/components/GamesTabContent/constant';
import ViewAllWrapper from './style';
// import BetsTableSection from '../Casino/BetsTableSection';
import i18n from '../../translation';
import ThreeDotLoader from '../../components/layout/Loader/ThreeDotLoader';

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
  } = useFetchGames(t, i18n.language);

  const isLiveCasino = categoriesGames?.name?.en === 'Live Casino' || Number(categoryId) === 56;
  const isBetskiOriginals = categoriesGames?.name?.en === 'Betski Originals' || Number(categoryId) === 57;
  const staticCardsCount = isLiveCasino
    ? liveGamesSliderCards?.length || 0
    : isBetskiOriginals
      ? BetskiOriginalCards?.length || 0
      : 0;

  const displayCount = (count || 0) + staticCardsCount;
  const displayTotalCount = (totalCount || 0) + staticCardsCount;

  return (
    <ViewAllWrapper className="view-all-wrapper">
      <Box className="view-all-page-wrap">
        <PageHeadingSection
          pageHeadingText={
            (categoriesGames?.CasinoGames?.length > 0 &&
              formatName(categoriesGames?.name?.[i18n.language] || categoriesGames?.name?.en)) ||
            ''
          }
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
                {loading ? (
                  <Box className="game-loader">
                    <ThreeDotLoader />
                  </Box>
                ) : categoriesGames?.CasinoGames?.length ? (
                  <>
                    {categoriesGames?.CasinoGames?.map((game, index) => (
                      <motion.div
                        key={game.casinoGameId || `game-${index}`}
                        initial="initial"
                        animate="animate"
                        variants={cardAnimation}
                        transition={{
                          duration: 0.5,
                          ease: 'easeOut',
                          // delay: index * 0.1,
                          delay: (index % 24) * 0.15,
                        }}
                      >
                        <CustomGameCard
                          gameImgSrc={
                            game?.thumbnailUrl?.s1 ||
                            game?.thumbnailUrl?.s2 ||
                            game?.thumbnailUrl?.s3 ||
                            game?.thumbnailUrl?.s4 ||
                            game?.thumbnailUrl ||
                            (game?.casinoGameId === 192
                              ? '../../../public/assets/images/stock-images/wheelImage.png'
                              : null)
                          }
                          game={game}
                          handleFavouriteGame={handleFavouriteGame}
                          onGamePlayRedirect={onGamePlayRedirect}
                          isLoggedIn={isLoggedIn}
                        />
                      </motion.div>
                    ))}
                    {(categoriesGames?.name?.en === 'Live Casino' || Number(categoryId) === 56) &&
                      liveGamesSliderCards.map((staticCard, sIndex) => (
                        <motion.div
                          key={`coming-${staticCard.id}-${sIndex}`}
                          initial="initial"
                          animate="animate"
                          variants={cardAnimation}
                          transition={{
                            duration: 0.5,
                            ease: 'easeOut',
                            delay: (((categoriesGames?.CasinoGames?.length || 0) + sIndex) % 24) * 0.15,
                          }}
                        >
                          {staticCard.gameCardContent}
                        </motion.div>
                      ))}
                    {(categoriesGames?.name?.en === 'Betski Originals' || Number(categoryId) === 57) &&
                      BetskiOriginalCards.map((staticCard, sIndex) => (
                        <motion.div
                          key={`coming-${staticCard.id}-${sIndex}`}
                          initial="initial"
                          animate="animate"
                          variants={cardAnimation}
                          transition={{
                            duration: 0.5,
                            ease: 'easeOut',
                            delay: (((categoriesGames?.CasinoGames?.length || 0) + sIndex) % 24) * 0.15,
                          }}
                        >
                          {staticCard.gameCardContent}
                        </motion.div>
                      ))}
                  </>
                ) : null}
              </Box>

              <Box className="load-more-btn-box">
                <Typography component="span" className="display-text">
                  {t('displayingGames', { count: displayCount, totalCount: displayTotalCount })}
                </Typography>
                {/* disable load more if no more data to load */}
                {count < totalCount && (
                  <CustomButton buttonType="tertiary" onClick={handleLoadMore} disabled={loadMoreLoading}>
                    {t('loadMore')}
                  </CustomButton>
                )}
              </Box>
            </Box>

            <ProvidersSliderSection />

            {/* <BetsTableSection /> */}
          </Box>
        </Box>
      </Box>
    </ViewAllWrapper>
  );
};

export default ViewAll;
