import { useDispatch, useSelector } from 'react-redux';
import { useGoogleLogin } from '@react-oauth/google';
import config from '@config/app.config';
import { googleLoginStart, metamaskLoginStart, phantomLoginStart } from '../../../../../redux-saga/auth/auth.redux';

const useSocialHooks = ({ login, referralCode }) => {
  const dispatch = useDispatch();
  const { metamaskLoading, phantomLoading } = useSelector((state) => state.auth);
  const handleMetaMaskLogin = () => {
    const payload = {
      referralCode: referralCode || '',
    };
    dispatch(metamaskLoginStart(payload));
  };
  const handlePhantomLogin = () => {
    const payload = {
      referralCode: referralCode || '',
    };
    dispatch(phantomLoginStart(payload));
  };
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      const userData = {
        credential: tokenResponse.access_token,
        isSignup: !login,
        isTermsAccepted: true,
        referralCode: referralCode || '',
      };
      dispatch(googleLoginStart(userData));
    },
    onError: () => {
      // onLoginError(errorResponse)
    },
  });

  const handleTwitchLogin = () => {
    const clientId = config.twitchClientId;
    const redirectUri = `${window.location.origin}/twitch-auth`;
    const scope = 'user:read:email';
    const twitchAuthUrl = `https://id.twitch.tv/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;
    window.location.href = twitchAuthUrl;
  };
  return {
    handleMetaMaskLogin,
    handlePhantomLogin,
    handleTwitchLogin,
    handleGoogleLogin,
    metamaskLoading,
    phantomLoading,
  };
};

export default useSocialHooks;
