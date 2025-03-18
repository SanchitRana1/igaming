// /* eslint-disable array-bracket-spacing */
// import React from 'react';
// import { Box, Grid, Typography } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import { CasinoObserverTargetWrapper, CasinoWrapper } from '../ViewAll/style';
// import useFetchRecentGames from './useFetchRecentGames';
// // import GameCard from '../../../components/UI-kit/GameCard/GameCard';
// // import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../constants';

// const Recents = () => {
//   const { t } = useTranslation();
//   const { games, loading, observerTarget, loadMoreLoading } = useFetchRecentGames(t);

//   // const gamesLoader = useMemo(
//   //   () => [...Array(VIEW_ALL_DISPLAY_GAME_LIMIT).keys()].map((item) => <GameCard key={item} loading />),
//   //   []
//   // );

//   return (
//     <>
//       <CasinoWrapper>
//         <Box className="games-heading-box">
//           <Typography variant="h2">Recents</Typography>
//         </Box>
//         <Grid className="game-card-grid-wrap">
//           {loading
//             ? null
//             : // gamesLoader
//               games?.length
//               ? games?.map((game) => (
//                   <Grid key={game?.casino_game_id} className="game-card-grid">
//                     {/* <GameCard
//                       navigateToGame={navigateToGame}
//                       gameImg={game?.thumbnail_url?.s1}
//                       gameId={game?.casino_game_id}
//                     /> */}
//                   </Grid>
//                 ))
//               : 'No Games Available!'}
//           {loadMoreLoading
//             ? null
//             : // gamesLoader
//               null}
//         </Grid>
//       </CasinoWrapper>
//       <CasinoObserverTargetWrapper>
//         <span ref={observerTarget} />
//       </CasinoObserverTargetWrapper>
//     </>
//   );
// };

// export default Recents;
