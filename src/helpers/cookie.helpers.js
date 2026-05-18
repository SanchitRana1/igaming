import { LANGUAGE, TOKEN } from '@utils/constants';

export const getAuthToken = () => localStorage.getItem(TOKEN);

export const setAuthToken = (authAccessToken) => {
  localStorage.setItem(TOKEN, authAccessToken);
};

export const removeAuthToken = () => {
  localStorage.removeItem(TOKEN);
};

export const signIn = (token) => {
  setAuthToken(token);
  return new Promise((res) => {
    setTimeout(() => res(true), 500);
  });
};

export const signOut = () => {
  localStorage.clear();
  removeAuthToken();
};

export const getPayloadFromToken = (token) => {
  if (token) {
    return JSON.parse(atob(token.split('.')[1]));
  }
  return null; // Explicit return for cases where token is falsy
};

export const isValidJSONString = (str) => {
  try {
    const val = JSON.parse(str);
    return val;
  } catch (error) {
    return str;
  }
};

export const getItem = (key) => {
  const value = localStorage.getItem(key);
  return isValidJSONString(value);
};
export const setItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};
export const setLocalLanguage = (lang) => {
  setItem(LANGUAGE, lang);
};

export const getLocalLanguage = () => getItem(LANGUAGE);
