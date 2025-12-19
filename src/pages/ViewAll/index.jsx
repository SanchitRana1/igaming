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
import useFetchGames from './useFetchGames';
import categoryIcons from './constant';
import {
  // liveGamesSliderCards,
  BetskiOriginalCards,
} from '../Casino/Home/components/GamesTabContent/constant';
import ViewAllWrapper from './style';
import i18n from '../../translation';
import ThreeDotLoader from '../../components/layout/Loader/ThreeDotLoader';

// animation config
const cardAnimation = {
  initial: { opacity: 0, x: '-100vw', y: '100%', scale: 0 },
  animate: { opacity: 1, x: 0, y: 0, scale: 1 },
};

// detect iOS
const isIOS = typeof navigator !== 'undefined' && /iPhone|iPad|iPod/i.test(navigator.userAgent);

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

  // const isLiveCasino = categoriesGames?.name?.en === 'Live Casino' || Number(categoryId) === 56;
  // const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const isBetskiOriginals = Number(categoryId) === 53;

  const staticCardsCount =
    // ? liveGamesSliderCards?.length
    // :
    isBetskiOriginals ? BetskiOriginalCards?.length : 0;

  const displayCount = (count || 0) + staticCardsCount;
  const displayTotalCount = (totalCount || 0) + staticCardsCount;

  // Decide wrapper based on platform
  const Wrapper = isIOS ? 'div' : motion.div;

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
                    {/* Dynamic games */}
                    {categoriesGames?.CasinoGames?.map((game, index) => (
                      <Wrapper
                        key={game.casinoGameId || `game-${index}`}
                        className="grid-card"
                        {...(!isIOS && {
                          initial: 'initial',
                          animate: 'animate',
                          variants: cardAnimation,
                          transition: {
                            duration: 0.5,
                            ease: 'easeOut',
                            delay: (index % 24) * 0.15,
                          },
                        })}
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
                      </Wrapper>
                    ))}

                    {/* Static Live Casino Cards */}
                    {/* {isLiveCasino &&
                      liveGamesSliderCards.map((staticCard, sIndex) => (
                        <Wrapper
                          key={`live-static-${sIndex}`}
                          className="grid-card"
                          {...(!isIOS && {
                            initial: 'initial',
                            animate: 'animate',
                            variants: cardAnimation,
                            transition: {
                              duration: 0.5,
                              ease: 'easeOut',
                              delay: (((categoriesGames?.CasinoGames?.length || 0) + sIndex) % 24) * 0.15,
                            },
                          })}
                        >
                          {staticCard.gameCardContent}
                        </Wrapper>
                      ))} */}

                    {/* Static Betski Originals Cards */}
                    {isBetskiOriginals &&
                      BetskiOriginalCards.map((staticCard, sIndex) => (
                        <Wrapper
                          key={`betski-static-${sIndex}`}
                          className="grid-card"
                          {...(!isIOS && {
                            initial: 'initial',
                            animate: 'animate',
                            variants: cardAnimation,
                            transition: {
                              duration: 0.5,
                              ease: 'easeOut',
                              delay: (((categoriesGames?.CasinoGames?.length || 0) + sIndex) % 24) * 0.15,
                            },
                          })}
                        >
                          {staticCard.gameCardContent}
                        </Wrapper>
                      ))}
                  </>
                ) : null}
              </Box>

              {/* Load more section */}
              <Box className="load-more-btn-box">
                <Typography component="span" className="display-text">
                  {t('displayingGames', {
                    count: displayCount,
                    totalCount: displayTotalCount,
                  })}
                </Typography>

                {count < totalCount && (
                  <CustomButton buttonType="tertiary" onClick={handleLoadMore} disabled={loadMoreLoading}>
                    {t('loadMore')}
                  </CustomButton>
                )}
              </Box>
            </Box>

            <ProvidersSliderSection />
          </Box>
        </Box>
      </Box>
    </ViewAllWrapper>
  );
};

export default ViewAll;
