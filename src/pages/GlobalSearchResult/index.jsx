// /* eslint-disable array-bracket-spacing */
// import React, { useMemo } from 'react';
// import { Box, Grid, Typography } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// // import { CasinoObserverTargetWrapper, CasinoWrapper } from '../Casino/ViewAll/style';
// import useGlobalSearch from './useGlobalSearch';
// import GameCard from '../../components/UI-kit/GameCard/GameCard';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../constants';

// const GlobalSearchResult = () => {
//   const { t } = useTranslation();
//   const { result,
//     loading,
//     // observerTarget,
//     navigateToGame } = useGlobalSearch(t);

//   const gamesLoader = useMemo(
//     () => [...Array(VIEW_ALL_DISPLAY_GAME_LIMIT).keys()].map((item) => <GameCard key={item} loading />),
//     []
//   );

//   return (
//     <>
//       {/* <CasinoWrapper> */}
//         <Box className="games-heading-box">
//           <Typography variant="h2">{t('HOME.SEARCH_RESULT')}</Typography>
//         </Box>
//         <Grid className="game-card-grid-wrap">
//           {loading
//             ? gamesLoader
//             : result?.rows?.length
//               ? result?.rows?.map((game) => (
//                   <Grid key={game?.casinoGameId} className="game-card-grid">
//                     <GameCard
//                       navigateToGame={navigateToGame}
//                       gameImg={game?.uptProviderImage?.s1 || game?.thumbnailUrl?.s1}
//                       gameId={game?.casinoGameId}
//                       favorite={!!game?.favoriteGameId}
//                     />
//                   </Grid>
//                 ))
//               : null}
//           {loading ? gamesLoader : null}
//         </Grid>
//         {!loading && !result?.rows?.length && (
//           <Grid textAlign="center">
//             <Typography variant="body1">{t('HOME.SEARCH_RESULT_ERROR')}</Typography>
//           </Grid>
//         )}
//       {/* </CasinoWrapper> */}
//       {/* <CasinoObserverTargetWrapper>
//         <span ref={observerTarget} />
//       </CasinoObserverTargetWrapper> */}
//     </>
//   );
// };

// export default GlobalSearchResult;
