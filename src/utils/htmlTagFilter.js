/* eslint-disable import/prefer-default-export */
export const anchorTagFilter = (anchorString) => {
  let value = ''
  let href = ''
  let isUsed = false
  if (anchorString && anchorString.includes('</a>')) {
    href = anchorString.split('>')[0].split('href=')[1].replaceAll('"', '').replaceAll("'", '')
    value = anchorString.split('>')[1].replaceAll('</a', '')
    isUsed = true
  }

  return { href, value, isUsed }
}
