// import Cookies from 'universal-cookie';
import { METAMASK_ID, TOKEN } from '../constants/index';

// const cookie = new Cookies();

export const getAuthToken = () => localStorage.getItem(TOKEN);

export const setAuthToken = (authAccessToken) => {
  localStorage.setItem(TOKEN, authAccessToken);
};

export const removeAuthToken = () => {
  //  cookie.remove(TOKEN, { domain: window.location.hostname, path: '/' });
  localStorage.clear();
};

// export const setCookieData = (key, data) => {
//   cookie.set(key, data);
// };

// export const removeCookieData = (key) => {
//   cookie.remove(key);
// };

/**
 * Parses payload object from jwt
 * @param {string} token
 * @returns {Object}
 */
export const getPayloadFromToken = (token) => {
  if (token) {
    return JSON.parse(atob(token.split('.')[ 1 ]));
  }
  return null;
};

export const setMetaMaskToken = (id) => {
  localStorage.setItem(METAMASK_ID, id);
};

export const removeMetaMaskToken = () => {
  localStorage.removeItem(METAMASK_ID);
};
