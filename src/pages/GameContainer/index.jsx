import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Grid, Typography } from '@mui/material';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import GameLoader from 'components/ui-kit/Loader/GameLoader/GameLoader';
import Button from 'components/molecules/Button/index';
import './GamePlay.scss';
import CustomModal from 'components/ui-kit/Modal/index';
import { resetInitGameData } from 'redux-thunk/redux/slices/games.slice';
import { openErrorToaster } from 'helpers/toaster.helpers';
import { getCasinoLaunchUrlStart, resetLaunchUrlData } from '../../redux-saga/redux/casino/launchGame';

const GameContainer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { gameId } = useParams();
  const [showConfirm, setShowConfirm] = useState(false);
  const { t } = useTranslation();
  const { casinoLaunchUrl, casinoLaunchUrlError, insufficientBalance, launchUrlUnavailable } = useSelector(state => state.sportbook.casinoLaunchGame)
  const [gameLoader, gameLoaderStatus] = useState(true);
  const iframeRef = useRef();

  useEffect(() => {
    const element = document.getElementById('game-container')
    element.scrollIntoView({ block: 'start', behavior: 'smooth', inline: 'start' })
  }, [])

  const initGame = (mode) => {
    setShowConfirm(false);
    dispatch(
      getCasinoLaunchUrlStart({
        currencyId: '1',
        currencyCode: 'CAD',
        isDemo: mode || false,
        gameId: Number(gameId),
      })
    );
  };

  // useEffect(()=> {
  //   if(userInfo?.Wallet?.limit?.daily_bet_limit > userInfo?.Wallet?.limit?.total_todays_place_bet){
  //     toast.error('Todays bet limit is exceeded')
  //     navigate(-1);
  //   }
  // }, [userInfo])

  useEffect(() => {
    if (gameId) {
      setShowConfirm(true);
    }
    return () => dispatch(resetLaunchUrlData())
  }, [])

  const handleGamePlay = (mode) => {
    initGame(mode);
  };

  useEffect(() => {
    if (launchUrlUnavailable === 'unavailable') {
      gameLoaderStatus(false)
    }
  }, [launchUrlUnavailable])

  useEffect(() => () => dispatch(resetInitGameData()), [location?.state]);

  const fullScreenHandler = () => {
    iframeRef.current.requestFullscreen();
  };

  useEffect(() => {
    if (insufficientBalance) {
      openErrorToaster({ message: 'Insufficient Balance' })
    }
  }, [insufficientBalance])

  if (insufficientBalance) {
    return (
      <div className="game-container" id='game-container'>
        <div className="iframe-container" ref={iframeRef}>
          <Typography style={{ textAlign: 'center', color: 'primary', fontWeight: '700' }}>
            You do not have sufficient balance
          </Typography>
        </div>
      </div>
    )
  }

  return (
    <div className="game-container" id='game-container'>
      {gameLoader && (
        <div className="game-loader">
          <GameLoader />
        </div>
      )}
      <div className="iframe-container" ref={iframeRef}>
        {launchUrlUnavailable === 'unavailable' ?
          <Typography style={{ textAlign: 'center', color: 'primary', fontWeight: '700' }}>
            {casinoLaunchUrlError || "This game is currently unavailable"}
          </Typography> :
          <iframe
            src={casinoLaunchUrl}
            title={t('casino')}
            width="100%"
            height="100%"
            onLoad={() => gameLoaderStatus(false)}
          />}
      </div>
      {launchUrlUnavailable !== 'unavailable' &&
        <div className="game-action-container">
          <Button onClick={fullScreenHandler}>
            <img src="/assets/images/common/full-screen.png" alt="Full Screen" />
          </Button>
          <Button onClick={() => navigate(-1)}>
            <img src="/assets/images/common/iframe-close.png" alt="Cross" />
          </Button>
        </div>}
      <CustomModal
        open={showConfirm}
        handleClose={() => null}
        title="Please select a game play mode!"
      >
        <Grid sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Grid sx={4} md={4} lg={4}>
            <Button
              type="button"
              className="btn btn-secondary text-uppercase w-100"
              onClick={() => handleGamePlay(true)}
              buttonlabel={<span>Demo</span>}
            />
          </Grid>
          <Grid sx={4} md={4} lg={4}>
            <Button
              type="button"
              className="btn btn-secondary text-uppercase w-100"
              onClick={() => handleGamePlay(false)}
              buttonlabel={<span>Real</span>}
            />
          </Grid>
        </Grid>
      </CustomModal>
    </div>
  );
};

export default GameContainer;
