import { TOKEN } from 'constants/index'

/* ==========================================================================
  Auth Token
========================================================================== */
export const getAuthTokenFromSession = () => JSON.parse(sessionStorage.getItem(TOKEN))

export const setAuthTokenInSession = (authAccessToken) => {
  sessionStorage.setItem(TOKEN, JSON.stringify(authAccessToken))
}

export const removeAuthTokenFromSession = () => {
  sessionStorage.removeItem(TOKEN)
}
/* ==========================================================================
  Signin Action
========================================================================== */
export const signIn = ({ token }) => {
  setAuthTokenInSession(token)
}

/* ==========================================================================
  Signout Action
========================================================================== */
export const signOut = () => {
  removeAuthTokenFromSession()
}
