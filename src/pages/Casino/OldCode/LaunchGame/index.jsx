import React, { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { launchGameStart } from '../../../../redux-saga/casino/launchGame/launchGame.redux';
// import NoDataFound from '../../../components/common-ui/NoDataFound';
import LaunchGameWrapper from './style';
// import CustomLoader from '../../../components/common-ui/Loader/CustomLoader';

const LaunchGame = () => {
  const dispatch = useDispatch();
  const gameRef = useRef(0);
  const { gameId, type } = useParams();
  const { loading, gameData, error } = useSelector((state) => state.casino.launchGame);
  const { userData, loading: userLoading, activeWallet } = useSelector((state) => state.user);
  const success = useSelector((state) => state.auth.success);

  useEffect(() => {
    if (success !== 'LOGOUT_SUCCESS' && !userLoading) {
      const isDemo = type === 'demo' || !userData;
      if (activeWallet?.currency?.code) {
        gameRef.current = 1;
        dispatch(
          launchGameStart({
            gameId,
            isDemo,
            currencyCode: activeWallet?.currency?.code,
            currencyId: activeWallet?.currency?.id,
          })
        );
      }
    }
  }, [
    dispatch,
    gameId,
    userData,
    type,
    userLoading,
    success,
    activeWallet?.currency?.code,
    activeWallet?.currency?.id,
  ]);

  return loading || userLoading || gameRef.current === 0 ? null : // <CustomLoader />
  !error && gameData?.launch_options?.game_url ? (
    <LaunchGameWrapper>
      <iframe
        // className={classes.iframecontainer}
        src={gameData?.launch_options?.game_url || ''}
        // ref={iframeRef}
        scrolling="yes"
        frameBorder="0"
        title="gameFrame"
        width="100%"
        height="100%"
      />
    </LaunchGameWrapper>
  ) : null;
  // <NoDataFound msg="Game Not Found" />
};

export default LaunchGame;
