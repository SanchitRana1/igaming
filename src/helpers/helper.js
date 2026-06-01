/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { useState, useEffect } from 'react';
import Parser from 'html-react-parser';
import i18next from 'i18next';
import Decimal from 'decimal.js-light';
import { PREVENT_SYMBOLS, oddsFormats } from '@utils/constants';
import dayjs from 'dayjs';
import axios from 'axios';
import notify from './notify.helpers';
import { playAudio } from '../utils/audioUtils';
import { safeDivide } from './sportsBookHelper';
// import { playAudio } from '../utils/audioUtils';

// export const getMultiplePathComponent = (paths, options) =>
//   paths.map((path) => ({
//     path,
//     ...options,
//   }));

// export const getUserId = () => {
//   const user = localStorage.getItem('authSession');
//   if (user) {
//     const { userId } = JSON.parse(user);
//     return userId;
//   }
//   return '';
// };

export const getCmsData = (cmsContent = null) => {
  if (cmsContent) {
    return Parser(cmsContent || '');
  }
  if (!cmsContent) {
    return null;
  }
  return null;
};

/**
 * Get localized value from an object based on current language
 * @param {string|object} value - Can be a string or object with language keys
 * @param {string} fallback - Optional fallback value
 * @returns {string|null} - Localized value or fallback
 */
export const getLocalizedValue = (value, fallback = null) => {
  if (!value) return fallback;

  // If value is an object, extract the language-specific value
  if (typeof value === 'object' && !Array.isArray(value)) {
    return value?.[i18next.language] || value?.en || fallback;
  }

  // If it's already a string, return as is
  return value;
};

// Appends current language code before file extension: banner-img.webp → banner-img-en.webp
export const getLocalizedImageSrc = (imageSrc) => {
  if (!imageSrc) return imageSrc;
  const lang = (i18next.language || 'en').toLowerCase();
  const lastDotIndex = imageSrc.lastIndexOf('.');
  if (lastDotIndex === -1) return imageSrc;
  return `${imageSrc.substring(0, lastDotIndex)}-${lang}${imageSrc.substring(lastDotIndex)}`;
};

// Resolves a localized image src; falls back to the -en version if the localized file doesn't load
export const useImageWithFallback = (src) => {
  const [validSrc, setValidSrc] = useState(src);

  useEffect(() => {
    if (!src) {
      setValidSrc(src);
      return;
    }
    setValidSrc(src);
    const img = new Image();
    img.onerror = () => {
      const fallback = src.replace(/-[a-z]{2}(\.\w+)$/, '-en$1');
      if (fallback !== src) setValidSrc(fallback);
    };
    img.src = src;
  }, [src]);

  return validSrc;
};

export const preventSymbolsInNumField = (e) => {
  if (PREVENT_SYMBOLS.includes(e.key)) {
    e.preventDefault();
  }
};

export const notifyError = (error = null, showCustomError = false) => {
  if (!error) {
    return null;
  }
  if ((error?.message && process.env.NODE_ENV === 'development') || showCustomError) {
    if (error?.message) {
      notify('ERROR', error?.message);
    }
    if (error?.[0]?.description) {
      notify('ERROR', error?.[0]?.description);
    }
    return null;
  }
  if (error && error?.[0]?.fields?.body?.[0]) {
    notify('ERROR', error?.[0]?.fields?.body?.[0]);
  } else if (error && error?.[0]?.description) {
    notify('ERROR', error?.[0]?.description);
  } else if (error && error?.errorMsg) {
    notify('ERROR', error?.errorMsg);
  } else {
    notify('ERROR', i18next.t('COMMON.ERROR'));
  }
  return null;
};

export const handleMouseDownPassword = (event) => {
  event.preventDefault();
};

export const getDefaultWallet = (wallets) => wallets?.find((item) => item?.defaultUserCurrency === true);

export const objectToFormData = (obj) => {
  const formData = new FormData();

  Object.entries(obj).forEach(([key, value]) => {
    formData.append(key, value);
  });

  return formData;
};

export const generateRandomKey = () => Math.floor(Math.random() * 100000);

export const checkFavGameStatus = (status, gameId) => {
  if (status?.casinoGameId === gameId) {
    return true;
  }
  return false;
};

export const checkFavMatchStatus = (status, matchId) => {
  if (`${status?.matchId}` === `${matchId}`) {
    return true;
  }
  return false;
};

export const formatName = (input) =>
  input
    ?.replace(/([a-z])([A-Z])/g, '$1 $2') // Insert space before uppercase letters
    ?.replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word

export const compareInString = (arg1, arg2) => `${arg1}` === `${arg2}`;

export const formatCurrency = (amount, decimals = 9, fallback = '0.00') => {
  const num = Number(amount);
  if (Number.isNaN(num) || !num) return fallback;

  const fixed = num.toFixed(decimals);

  // Split the number into integer and decimal parts
  const [integerPart, decimalPart] = fixed.split('.');

  // Trim trailing zeros from the decimal part
  let trimmedDecimalPart = decimalPart ? decimalPart.replace(/0+$/, '') : '';
  trimmedDecimalPart = trimmedDecimalPart?.length === 1 ? `${trimmedDecimalPart}0` : trimmedDecimalPart;

  return trimmedDecimalPart ? `${integerPart}.${trimmedDecimalPart}` : `${integerPart}.00`;
};

export const filterByValue = (array, value) =>
  array?.filter((data) => data?.page_type?.toLowerCase() === value?.toLowerCase());

export const convertCurrency = ({
  displayInFiat = false,
  activeWallet = null,
  activeFiatWallet = null,
  amount = 0,
}) => {
  let tempAmount = Number(amount);
  if (!activeWallet) {
    return tempAmount;
  }
  const rate = Number(activeWallet?.Currency?.exchangeRate);
  if (!Number.isFinite(rate) || rate === 0) {
    return tempAmount;
  }
  if (displayInFiat) {
    tempAmount = safeDivide(new Decimal(1), rate)
      .times(Number(amount))
      .times(Number(activeFiatWallet?.Currency?.exchangeRate));

    return tempAmount;
  }
  return tempAmount;
};

export const currencyConversion = ({ amount, activeWallet, activeFiatWallet, convertToCrypto = false }) => {
  let tempAmount = Number(amount);
  if (!activeWallet || !activeFiatWallet) {
    return tempAmount;
  }
  if (convertToCrypto) {
    const fiatRate = Number(activeFiatWallet?.Currency?.exchangeRate);
    if (!Number.isFinite(fiatRate) || fiatRate === 0) return tempAmount;
    const walletRate = Number(activeWallet?.Currency?.exchangeRate);
    tempAmount = safeDivide(new Decimal(1), fiatRate).times(Number(amount)).times(walletRate);
  } else {
    const walletRate = Number(activeWallet?.Currency?.exchangeRate);
    if (!Number.isFinite(walletRate) || walletRate === 0) return tempAmount;
    const fiatRate = Number(activeFiatWallet?.Currency?.exchangeRate);
    tempAmount = safeDivide(new Decimal(1), walletRate).times(Number(amount)).times(fiatRate);
  }
  console.log({ tempAmount });
  return tempAmount;
};

export const logData = (data) => {
  const { matchMarkets: newMarket, providerMatchId, messageNumber, sendingTimestamp, type } = data;
  const receivingTime = Date.now();
  const betradarDifference = (+receivingTime - messageNumber) / 1000;
  const serverTimeDifference = (+receivingTime - sendingTimestamp) / 1000;
  const betradarColor = betradarDifference < 2 ? '\x1b[32m' : '\x1b[31m';
  const processingTime = betradarDifference - serverTimeDifference;
  const processingTimeColor = processingTime < 2 ? '\x1b[32m' : '\x1b[31m';
  // const networkDelay = serverTimeDifference - processingTime;
  const under2sec = +betradarDifference >= 1 ? 'Over 1 Second' : '';
  // if (+betradarDifference >= 1) {
  if (type) {
    playAudio();
    // eslint-disable-next-line no-console
    console.log('%cBetstop', 'color: red; font-size: 24px; font-weight: bold;');
    // eslint-disable-next-line no-console
    console.log(
      `Betstop Receiving ${providerMatchId} - #${newMarket?.market?.providerMarketId || 'market not found'} - ${messageNumber} - ${receivingTime} ` +
        `BetradarDifferenceTime ${betradarColor}${betradarDifference}\x1b[0m ` +
        `ServerTimeDifference \x1b[94m${serverTimeDifference}\x1b[0m ` +
        `ProcessingTime ${processingTimeColor}${processingTime.toFixed(3)} |` +
        `Outcomes ${data?.matchMarkets?.outcomes?.length || ''} ${under2sec}`,
      data
    );
    // eslint-disable-next-line no-console
  } else {
    // eslint-disable-next-line no-console
    console.log(
      `Receiving ${providerMatchId} - #${newMarket?.market?.providerMarketId || 'market not found'} - ${messageNumber} - ${receivingTime} ` +
        `BetradarDifferenceTime ${betradarColor}${betradarDifference}\x1b[0m ` +
        `ServerTimeDifference \x1b[94m${serverTimeDifference}\x1b[0m ` +
        `ProcessingTime ${processingTimeColor}${processingTime.toFixed(3)} ` +
        `Outcomes ${data?.matchMarkets?.outcomes?.length || ''} ${under2sec}`,
      data
    );
    // eslint-disable-next-line no-console
  }
  // }
};
// eslint-disable-next-line consistent-return
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.warn('Copy failed:', error);
    return false;
  }
};

export const toTitleCase = (str) => str?.replace(/\b\w/g, (char) => char.toUpperCase());

export function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

export const formatCurrencyWithComma = (value) => {
  if (!value) return '';
  // Remove all characters except numbers and decimal
  const cleaned = value.toString().replace(/[^\d.]/g, '');
  const [integerPart, decimalPart] = cleaned.split('.');

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimalPart ? `$ ${formattedInteger}.${decimalPart} USD` : `$ ${formattedInteger} USD`;
};

export const formattedDate = (matchDate) => {
  const now = dayjs();
  const match = dayjs(matchDate);
  const base = match.format('MMM DD, hh:mm A');
  return match.isAfter(now) ? `${base} (${match?.fromNow ? match.fromNow() : ''})` : base;
};

/**
 * @param {string} htmlContent
 * @returns {Array}
 */
export const parsePromotionContent = (htmlContent) => {
  if (!htmlContent) return [];

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;

  const contentBlocks = [];
  const elements = tempDiv.children;

  for (let i = 0; i < elements.length; i += 1) {
    const element = elements[i];
    const tagName = element.tagName.toLowerCase();
    const text = element.textContent.trim();

    if (text) {
      if (tagName.startsWith('h')) {
        contentBlocks.push({
          type: 'heading',
          text,
          level: parseInt(tagName.charAt(1), 10),
        });
      } else if (tagName === 'p') {
        contentBlocks.push({
          type: 'paragraph',
          text,
          html: element.innerHTML.trim(),
        });
      } else if (tagName === 'ol' || tagName === 'ul') {
        const listItems = element.children;
        for (let j = 0; j < listItems.length; j += 1) {
          const li = listItems[j];
          if (li.tagName.toLowerCase() === 'li') {
            const clonedLi = li.cloneNode(true);
            const nestedListsToRemove = clonedLi.querySelectorAll('ul, ol');
            nestedListsToRemove.forEach((nested) => nested.remove());

            const directText = clonedLi.textContent.trim();
            const directHtml = clonedLi.innerHTML.trim();

            if (directText) {
              const formattedText = tagName === 'ol' ? `${j + 1}. ${directText}` : `• ${directText}`;
              const formattedHtml = tagName === 'ol' ? `${j + 1}. ${directHtml}` : `• ${directHtml}`;
              contentBlocks.push({
                type: 'list-item',
                text: formattedText,
                html: formattedHtml,
                listType: tagName,
                isMainItem: true,
              });
            }

            const nestedLists = li.querySelectorAll('ul, ol');
            nestedLists.forEach((nestedList) => {
              const nestedItems = nestedList.children;
              for (let l = 0; l < nestedItems.length; l += 1) {
                const nestedLi = nestedItems[l];
                if (nestedLi.tagName.toLowerCase() === 'li') {
                  const nestedText = nestedLi.textContent.trim();
                  const nestedHtml = nestedLi.innerHTML.trim();
                  if (nestedText) {
                    contentBlocks.push({
                      type: 'list-item',
                      text: `    • ${nestedText}`,
                      html: `    • ${nestedHtml}`,
                      listType: nestedList.tagName.toLowerCase(),
                      isMainItem: false,
                    });
                  }
                }
              }
            });
          }
        }
      }
    }
  }

  return contentBlocks;
};

/**
 * @param {Array} contentBlocks
 * @returns {Array}
 */
export const groupContentByHeadings = (contentBlocks) => {
  const groupedContent = [];
  let currentSection = null;

  contentBlocks.forEach((block) => {
    if (block.type === 'heading') {
      currentSection = {
        heading: block.text,
        paragraphs: [],
      };
      groupedContent.push(currentSection);
    } else if ((block.type === 'paragraph' || block.type === 'list-item') && currentSection) {
      currentSection.paragraphs.push({
        text: block.text,
        html: block.html || block.text,
      });
    }
  });

  return groupedContent;
};
// export function oddsConverter(value, oddType) {
//   if (!value || value === '-') return '-';
//   if (oddType === oddsFormats[0]) return parseFloat(value).toFixed(2);
//   if (oddType === oddsFormats[2]) return `${parseFloat(value - 1).toFixed(2)}/1`;

//   const val = value.toString();
//   const dotIndex = val.indexOf('.');
//   let roundedValue;
//   if (dotIndex >= 0) {
//     if (dotIndex === val.length - 2) {
//       roundedValue = `${val}0`;
//     } else {
//       roundedValue = val.slice(0, dotIndex + 3);
//     }
//   } else {
//     roundedValue = `${val}.00`;
//   }
//   if (oddType === oddsFormats[1]) {
//     roundedValue = parseFloat(roundedValue);
//     if (roundedValue >= 2) {
//       roundedValue = (roundedValue - 1) * 100;
//     }
//     if (value < 2) {
//       roundedValue = -100 / (roundedValue - 1);
//     }

//     roundedValue = roundedValue.toFixed(0);
//     roundedValue = roundedValue > 0 ? `+${roundedValue}` : `${roundedValue}`;
//   }
//   return roundedValue;
// }
// function decimalToFraction(decimal, tolerance = 1.0e-6) {
//   let numerator = 1;
//   let denominator = 1;
//   let fraction = numerator / denominator;

//   while (Math.abs(fraction - decimal) > tolerance) {
//     if (fraction < decimal) {
//       numerator += 1;
//     } else {
//       denominator += 1;
//       numerator = Math.round(decimal * denominator);
//     }
//     fraction = numerator / denominator;
//   }

//   return `${numerator}/${denominator}`;
// }

export function oddsConverter(value, oddType) {
  if (!value || value === '-') return '-';

  const decimal = parseFloat(value);

  // Decimal
  if (oddType === oddsFormats[0]) {
    return decimal.toFixed(2);
  }

  // Fractional
  if (oddType === oddsFormats[2]) {
    // const fractionalValue = decimal - 1;
    // return decimalToFraction(fractionalValue);
    const fractionalValue = (decimal - 1) * 100;
    return `${Math.round(fractionalValue)}/100`;
  }

  // American
  let roundedValue = decimal;
  if (oddType === oddsFormats[1]) {
    if (roundedValue >= 2) {
      roundedValue = (roundedValue - 1) * 100;
    } else {
      roundedValue = -100 / (roundedValue - 1);
    }
    roundedValue = Math.round(roundedValue);
    return roundedValue > 0 ? `+${roundedValue}` : `${roundedValue}`;
  }

  return '-';
}
export function getClientIp() {
  return axios.get('https://api.ipify.org?format=json').then((res) => res.data.ip);
}

export const normalizeStake = (stake) => {
  if (stake === null || stake === undefined || stake === '') return '';
  return stake;
};
export const isBetskiRoyal = (vipUser) =>
  vipUser?.currentVipTier?.name === 'Betski Royal' || vipUser?.currentVipTier?.levelRank === 28;

export const validateAmount = ({ amount, limits, t }) => {
  const value = Number(amount);

  if (!value || value < limits?.minBet) {
    // return `Minimum Bet ${limits?.minBet}`;
    return t('minimumBet', { amount: limits?.minBet });
  }

  if (value > limits?.maxBet) {
    // return `Maximum Bet ${limits?.maxBet}`;
    return t('maximumBet', { amount: limits?.maxBet });
  }

  return '';
};
// export const normalizeNotification = (raw) => {
//   const lang = i18next.language || 'en';

//   // 🔹 PRIVATE / SOCKET notification
//   if (raw?.private_notification_message || raw?.messages) {
//     const data = raw.private_notification_message || raw;

//     const message =
//       data.messages?.[lang] ||
//       data.messages?.en ||
//       {};

//     let description = message.description || '';

//     const icon = data.payload?.currency || null;
//     const amount = data.payload?.amount ?? null;

//     /**
//      * Replace [currency] placeholder with icon + amount
//      * Example:
//      * "Your withdrawal request of [currency] 0.73 is in progress."
//      */
//     if (description.includes('[currency]') && icon) {
//       description = description.replace(
//         '[currency]',
//         `<img
//            src="${icon}"
//            alt="currency"
//            style="width:16px;height:16px;vertical-align:middle;margin-right:4px;"
//          />`
//       );
//     }

//     /**
//      * Fallback for badly formatted translations
//      * (like URL + amount stuck together)
//      */
//     if (!description.includes('<img') && icon && amount) {
//       description = `${description}
//         <img
//           src="${icon}"
//           alt="currency"
//           style="width:16px;height:16px;vertical-align:middle;margin-left:6px;"
//         /> ${amount}`;
//     }

//     return {
//       id: raw.notification_id || Date.now(),
//       title: message.title || '',
//       description, // ⚠️ contains HTML
//       icon,
//       amount,
//       createdAt: raw.created_at || new Date().toISOString(),
//       isRead: raw.is_read ?? false,
//       type: data.type || 'PRIVATE',
//     };
//   }

//   // 🔹 GLOBAL / API notification
//   return {
//     id: raw.notification_id,
//     title: raw.reference_type || '',
//     description: raw.notification_message || '',
//     icon: null,
//     amount: null,
//     createdAt: raw.created_at,
//     isRead: raw.is_read ?? false,
//     type: 'GLOBAL',
//   };
// };
export const normalizeNotification = (raw) => {
  const lang = i18next.language || 'en';

  // const data = raw?.private_notification_message || raw;
  const data = raw?.private_notification_message || raw?.payload || raw;
  const id = raw?.notification_id || data?.notification_id;
  // || [data?.type || 'PRIVATE', raw?.created_at || data?.created_at, data?.payload?.currency, data?.payload?.amount]
  //   .filter(Boolean)
  //   .join('|');
  // const id = i;

  // 🔹 PRIVATE / SOCKET notification
  if (raw?.private_notification_message || raw?.messages) {
    const message = data.messages?.[lang] || data.messages?.en || {};

    let description = message.description || '';

    const icon = data?.payload?.currency || null;
    const amount = data?.payload?.amount ?? null;
    const tierLogo = data?.payload?.tierLogo || null;
    const iconStyle = 'width:20px;height:20px;vertical-align:middle;margin:2px 0px;';
    // Replace [currency]
    if (description.includes('[currency]') && icon) {
      description = description.replace(
        '[currency]',
        `<img 
          src="${icon}" 
          alt="currency" 
          style=${iconStyle}
        />`
      );
    }
    if (description.includes('[tierLogo]') && tierLogo) {
      description = description.replace(
        '[tierLogo]',
        `<img 
          src="${tierLogo}" 
          alt="tierLogo" 
          style=${iconStyle}
        />`
      );
    }

    // // Fallback
    // if (!description.includes('<img') && icon && amount) {
    //   description = `${description}
    //     <img
    //       src="${icon}"
    //       alt="currency"
    //       style="width:16px;height:16px;vertical-align:middle;margin-left:6px;"
    //     /> ${amount}`;
    // }

    return {
      id,
      title: message.title || '',
      description,
      icon,
      amount,
      createdAt: raw.created_at || data.created_at,
      // isRead: raw.is_read ?? false,
      isRead: Boolean(raw.is_read) ?? false,
      type: data.type || 'PRIVATE',
      payload: data.payload || null,
    };
  }

  // 🔹 GLOBAL / API notification
  return {
    id,
    title: raw.reference_type || '',
    description: raw.notification_message || '',
    icon: null,
    amount: null,
    createdAt: raw.created_at,
    // isRead: raw.is_read ?? false,
    isRead: Boolean(raw.is_read) ?? false,
    type: 'GLOBAL',
  };
};

export const getTimeLeft = (endDate) => {
  if (!endDate) return null;

  // const now = new Date();
  // const end = new Date(endDate);
  const now = Date.now();
  const end = new Date(endDate).getTime();
  const diff = end - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / (24 * 60 * 60)),
    hours: Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60)),
    minutes: Math.floor((totalSeconds % (60 * 60)) / 60),
    seconds: totalSeconds % 60,
  };
};

export const formatPrizePool = (value) => {
  if (!value) return '0';
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  if (num >= 1000) {
    return `${num / 1000}k`;
  }

  return num;
};

export const formatCurrencyComma = (value) => {
  if (!value) return '';
  // Remove all characters except numbers and decimal
  const cleaned = value.toString().replace(/[^\d.]/g, '');
  const [integerPart, decimalPart] = cleaned.split('.');
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimalPart ? `$ ${formattedInteger}.${decimalPart}` : `$ ${formattedInteger}`;
};

export const getDaysLeft = (date = '') => {
  if (!date) return 0;

  const now = dayjs.utc();
  const target = dayjs.utc(date);

  const daysLeft = Math.ceil(target.diff(now, 'day', true));

  return daysLeft > 0 ? daysLeft : 0; // avoid negatives
};

export const formatCardNumber = (value) => {
  const v = value.replace(/\D/g, '').slice(0, 19);
  const matches = v.match(/\d{1,4}/g);
  return matches ? matches.join(' ') : '';
};
