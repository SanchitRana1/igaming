import { Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect } from 'react';
import { getQueryParam } from '../../helpers/helper';
import { twitchAuthStart } from '../../redux-saga/auth/auth.redux';
import ThreeDotLoader from '../../components/layout/Loader/ThreeDotLoader';

const TwitchAuth = () => {
  const dispatch = useDispatch();
  const authCode = getQueryParam('code');
  const twitchLoading = useSelector((state) => state.auth.twitchLoading);

  useEffect(() => {
    if (authCode) {
      dispatch(twitchAuthStart({ code: authCode }));
    }
  }, [authCode, dispatch]);

  return (
    <Grid>
      <Grid>Authenticating with Twitch</Grid>
      <Grid>Please do not switch or close this Window!</Grid>
      {twitchLoading ? <ThreeDotLoader /> : null}
    </Grid>
  );
};

export default TwitchAuth;
