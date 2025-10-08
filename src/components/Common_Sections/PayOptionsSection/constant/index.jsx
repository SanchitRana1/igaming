import i18n from '../../../../translation';

const { t } = i18n;
const imgPath = '/assets/images/stock-images/';

const payOptionsContent = {
  titleText: t('depositBonus100Percent'),
  subtitleText: t('upTo25000'),
  payOptionImgs: [
    `${imgPath}payment-option-apple-pay.webp`,
    `${imgPath}payment-option-master-card.webp`,
    `${imgPath}payment-option-visa-card.webp`,
    `${imgPath}payment-option-american-express.webp`,
  ],
  currencyImgs: [
    `${imgPath}currency-bitcoin-img.webp`,
    `${imgPath}currency-ethereum-img.webp`,
    `${imgPath}currency-solana-img.webp`,
    `${imgPath}currency-tether-img.webp`,
    `${imgPath}currency-usd-coin-img.webp`,
    `${imgPath}currency-xrp-img.webp`,
    `${imgPath}currency-avalanche-img.webp`,
  ],
};

export default payOptionsContent;
