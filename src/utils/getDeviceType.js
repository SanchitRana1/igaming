/* eslint-disable import/prefer-default-export */
export const getDeviceType = () => {
  const {height} = window.screen
  const {width} = window.screen
  if (height <= 950 && width <= 480) {
    return 'mobile'
  } if (width <= 820 && height <= 1180) {
    return 'tablet'
  }
    return 'desktop'

}
