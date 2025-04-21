import React, { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { launchGameStart } from '@reduxSaga/casino/launchGame/launchGame.redux';
// import NoDataFound from '../../../components/common-ui/NoDataFound';
import './GamePlay.scss';
import CloseXIcon from '@assets/icons/Close-X';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import CustomButtonIcon from '../../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import SBLoader from '../../../../../components/layout/Loader-logo/SBLoader';
// import LaunchGameWrapper from './style';
// import CustomLoader from '../../../components/common-ui/Loader/CustomLoader';

const LaunchGame = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const gameRef = useRef(0);
  const { gameId, type } = useParams();
  const { loading, gameData, error } = useSelector((state) => state.casino.launchGame);
  const { userData, loading: userLoading, activeWallet } = useSelector((state) => state.user);
  const success = useSelector((state) => state.auth.success);

  useEffect(() => {
    if (success !== 'LOGOUT_SUCCESS' && !userLoading) {
      // const isDemo = type === 'demo' || !userData;
      if (activeWallet?.Currency?.code) {
        gameRef.current = 1;
        dispatch(
          launchGameStart({
            gameId: Number(gameId),
            isDemo: false,
            currencyCode: activeWallet?.Currency?.code || 'USD',
            currencyId: activeWallet?.currency?.id || '1',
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
    activeWallet?.Currency?.code,
    activeWallet?.Currency?.id,
  ]);
  const fullScreenHandler = () => {
    gameRef.current.requestFullscreen();
  };
  return (
    // <LaunchGameWrapper>
    <div className="game-container" id="game-container">
      {loading || userLoading || gameRef.current === 0 ? (
        <div className="game-loader">
          <SBLoader />
        </div>
      ) : !error && gameData?.launch_url ? (
        <div className="iframe-container" ref={gameRef}>
          <iframe
            // className={classes.iframecontainer}
            src={gameData?.launch_url || ''}
            // ref={iframeRef}
            scrolling="yes"
            frameBorder="0"
            title="gameFrame"
            width="100%"
            height="100%"
          />
        </div>
      ) : null}

      <div className="game-action-container">
        <CustomButtonIcon className="icon-btn" onClick={fullScreenHandler}>
          <FullscreenIcon />
        </CustomButtonIcon>
        <CustomButtonIcon className="icon-btn" onClick={() => navigate(-1)}>
          <CloseXIcon />
        </CustomButtonIcon>
      </div>
    </div>
  );

  // <NoDataFound msg="Game Not Found" />
};

export default LaunchGame;
