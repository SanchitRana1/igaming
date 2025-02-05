/* eslint-disable array-bracket-spacing */
import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
// import GameCard from '../../../components/UI-kit/GameCard/GameCard';
import { CasinoObserverTargetWrapper, CasinoWrapper } from './style';
import useFetchGames from './useFetchGames';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../constants';

const Casino = () => {
  const { t } = useTranslation();
  const { categoriesGames, loading, category, subCategory, observerTarget, loadMoreLoading, page } = useFetchGames(t);

  // const gamesLoader = useMemo(
  //   () => [...Array(VIEW_ALL_DISPLAY_GAME_LIMIT).keys()].map((item) => <GameCard key={item} loading />),
  //   []
  // );

  return (
    <>
      <CasinoWrapper>
        <Box className="games-heading-box">
          <Typography variant="h2">{subCategory || category || ''}</Typography>
        </Box>

        <Grid className="game-card-grid-wrap">
          {loading
            ? null
            : // gamesLoader
              categoriesGames?.length
              ? categoriesGames.map((game) => (
                  <Grid key={game?.casinoGameId} className="game-card-grid">
                    {/* <GameCard
                      navigateToGame={navigateToGame}
                      gameImg={game?.uptProviderImage?.s1 || game?.thumbnailUrl?.s1}
                      gameId={game?.casinoGameId}
                      favorite={!!game?.favorite?.length}
                    /> */}
                  </Grid>
                ))
              : null}
          {loadMoreLoading
            ? null
            : // gamesLoader
              null}
        </Grid>
        {!loading && !categoriesGames?.length && page?.current !== 0 ? (
          <Box marginTop="50px" justifyContent="center" className="games-heading-box">
            <Typography variant="h2">Coming Soon...</Typography>
          </Box>
        ) : null}
      </CasinoWrapper>
      <CasinoObserverTargetWrapper>
        <span ref={observerTarget} />
      </CasinoObserverTargetWrapper>
    </>
  );
};

export default Casino;
