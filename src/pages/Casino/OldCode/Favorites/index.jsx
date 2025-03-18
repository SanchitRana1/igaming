// /* eslint-disable array-bracket-spacing */
// import React from 'react';
// import { Box, Grid, Typography } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import { CasinoObserverTargetWrapper, CasinoWrapper } from '../ViewAll/style';
// import useFetchFavGames from './useFetchFavGames';
// // import GameCard from '../../../components/UI-kit/GameCard/GameCard';
// // import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../constants';

// const Favorites = () => {
//   const { t } = useTranslation();
//   const {
//     favGames,
//     loading,
//     observerTarget,
//     loadMoreLoading,
//     // navigateToGame
//   } = useFetchFavGames(t);

//   // const gamesLoader = useMemo(
//   //   () => [...Array(VIEW_ALL_DISPLAY_GAME_LIMIT).keys()].map((item) => <GameCard key={item} loading />),
//   //   []
//   // );

//   return (
//     <>
//       <CasinoWrapper>
//         <Box className="games-heading-box">
//           <Typography variant="h2">{t('HOME.FAVORITES')}</Typography>
//         </Box>
//         <Grid className="game-card-grid-wrap">
//           {loading
//             ? // gamesLoader
//               null
//             : favGames?.length
//               ? favGames.map((game) => (
//                   <Grid key={game?.favoriteGameId} className="game-card-grid">
//                     {/* <GameCard
//                       navigateToGame={navigateToGame}
//                       gameImg={game?.casinoGame?.uptProviderImage?.s1 || game?.casinoGame?.thumbnailUrl?.s1}
//                       gameId={game?.casinoGameId}
//                       favorite={!!game?.favoriteGameId}
//                     /> */}
//                   </Grid>
//                 ))
//               : null}
//           {loadMoreLoading
//             ? null
//             : //  gamesLoader
//               null}
//         </Grid>
//         {!loading && !favGames?.length && (
//           <Grid textAlign="center">
//             <Typography variant="body1">{t('HOME.NO_FAVORITES')}</Typography>
//           </Grid>
//         )}
//       </CasinoWrapper>
//       <CasinoObserverTargetWrapper>
//         <span ref={observerTarget} />
//       </CasinoObserverTargetWrapper>
//     </>
//   );
// };

// export default Favorites;
