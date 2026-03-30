import React, { useEffect, useMemo, useState, useCallback } from 'react';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, CircularProgress, Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material';
import CustomButton from '../../../../../components/Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
// import CurrencyDropdown from '../../../../components/Common_Sections/DepositModalSection/components/child-components/CurrencyDropdown';
import { fetchFiatCurrencyDataStart, getUserWalletsStart } from '../../../../../redux-saga/user/user.redux';
import InfoIcon from '../../../../../assets/icons/Info';
import ClaimBonusModalWrapper from './style';

const imgPath = '/assets/images/stock-images/';

const fiatSymbolMap = {
  bitcoin: 'BTC',
  ethereum: 'ETH',
  tether: 'USDT',
  'usd-coin': 'USDC',
  binancecoin: 'BNB',
  ripple: 'XRP',
  cardano: 'ADA',
  dogecoin: 'DOGE',
  solana: 'SOL',
  tron: 'TRX',
  litecoin: 'LTC',
  'the-open-network': 'TON',
};

const ClaimBonusModal = ({ open, bonus, onClose, onConfirm, isSubmitting = false, isBonusClaiming = false, t }) => {
  const dispatch = useDispatch();
  const {
    userWallets = [],
    activeWallet,
    fiatCurrencyData,
    fiatCurrencyDataLoading,
  } = useSelector((state) => state.user || {});
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [convertedAmount, setConvertedAmount] = useState(null);

  useEffect(() => {
    if (open && !userWallets?.length) {
      dispatch(getUserWalletsStart());
    }
  }, [dispatch, open, userWallets?.length]);

  useEffect(() => {
    if (open && !fiatCurrencyData && !fiatCurrencyDataLoading) {
      dispatch(fetchFiatCurrencyDataStart());
    }
  }, [dispatch, fiatCurrencyData, fiatCurrencyDataLoading, open]);

  const currencyOptions = useMemo(
    () =>
      (userWallets || [])
        .map((wallet) => ({
          label: wallet?.Currency?.name || wallet?.Currency?.code,
          value: (wallet?.Currency?.code || wallet?.currencyCode || '').toUpperCase(),
          icon: wallet?.Currency?.symbol,
          wallet,
        }))
        .filter((item) => item.value),
    [userWallets]
  );

  const priceByCode = useMemo(() => {
    const map = {};
    Object.entries(fiatCurrencyData || {}).forEach(([key, value]) => {
      const code = fiatSymbolMap[key];
      if (code && value?.usd) {
        map[code.toUpperCase()] = Number(value.usd);
      }
    });
    map.USD = 1;
    map.USDT = 1;
    map.USDC = 1;
    map.USDTERC20 = 1;
    return map;
  }, [fiatCurrencyData]);

  const defaultCurrencyOption = useMemo(() => {
    if (!currencyOptions.length) return null;
    const preferredCode = activeWallet?.Currency?.code?.toUpperCase();
    const byPreference = currencyOptions.find((item) => item.value === preferredCode);
    return byPreference || currencyOptions[0];
  }, [activeWallet, currencyOptions]);

  // const formatAmount = (amount) => {
  //   if (!amount || Number.isNaN(Number(amount))) return '0.00';
  //   return Number(amount).toFixed(2);
  // };

  const isDailyRewardBonus = useMemo(() => {
    const bonusType = bonus?.type.toLowerCase();
    return bonusType === 'daily_calender_bonus';
  }, [bonus]);

  const formatConvertedAmount = (amount, currencyCode) => {
    if (amount === null || amount === undefined || Number.isNaN(amount)) return '--';
    const code = (currencyCode || '').toUpperCase();
    const decimals = code === 'USDT' ? 6 : 2;
    return `${Number(amount).toFixed(decimals)} ${code || ''}`;
  };

  const calculateConvertedAmount = useCallback(
    (bonusAmount, currencyCode) => {
      if (!currencyCode) return null;
      const numericAmount = Number(bonusAmount);
      if (Number.isNaN(numericAmount)) return null;
      const code = (currencyCode || '').toUpperCase();
      const usdRate = priceByCode[code];

      if (usdRate) {
        return numericAmount / usdRate;
      }

      return numericAmount;
    },
    [priceByCode]
  );

  useEffect(() => {
    if (!open) {
      setSelectedCurrency(null);
      setConvertedAmount(null);
      return;
    }
    setSelectedCurrency((prev) => prev || 'USD');
  }, [defaultCurrencyOption, open]);

  useEffect(() => {
    if (!open || !bonus || !selectedCurrency) {
      setConvertedAmount(null);
      return;
    }
    const amount = calculateConvertedAmount(bonus.amount, selectedCurrency);
    setConvertedAmount(amount);
  }, [bonus, calculateConvertedAmount, open, selectedCurrency]);

  const handleCurrencyChange = (currencyCode) => {
    setSelectedCurrency(currencyCode);
    const amount = calculateConvertedAmount(bonus?.amount, currencyCode);
    setConvertedAmount(amount);
  };

  const handleConfirm = () => {
    if (!bonus || !selectedCurrency) return;
    const payload = {
      bonusId: bonus?.id ? [bonus.id] : [],
      amount: Number(convertedAmount ?? bonus.amount),
      bonusType: bonus?.bonusType || bonus?.type || bonus?.bonus_type,
      currencyCode: (selectedCurrency || '').toUpperCase(),
    };
    onConfirm(payload);
  };

  return (
    <CustomModalDialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent={
        <Box className="brand-logo-box">
          <img src={BrandLogo} alt="Brand Logo" />
        </Box>
      }
      customModalDialog="claim-bonus-modal-dialog"
    >
      <ClaimBonusModalWrapper>
        <Box className="claim-bonus-wrap">
          <Box className="claim-bonus-box">
            <Box className="character-img-box">
              <img src={`${imgPath}claim-bonus-character-img.webp`} alt="Icon" />
            </Box>

            <Box className="title-text-box">
              <Typography variant="h6" className="title-text">
                You’ve Got Free Spins!
              </Typography>
              <Typography variant="body1" className="para-text">
                Good news! You have free spins waiting for you. Complete the requirement and start spinning instantly.
              </Typography>
            </Box>

            <Box className="claim-bonus-details-statistics-wrap">
              <Box className="currency-select-box">
                <Typography component="span" className="label-text">
                  {t('SelectCurrency')}
                </Typography>

                <FormControl>
                  <RadioGroup
                    row
                    value={selectedCurrency || 'USD'}
                    onChange={(e) => handleCurrencyChange(e.target.value)}
                    name="claim-bonus-currency"
                  >
                    <FormControlLabel value="USD" control={<Radio />} label="USD" />
                    <FormControlLabel value="USDT" control={<Radio />} label="USDT" />
                  </RadioGroup>
                </FormControl>
              </Box>

              <Box className="claim-bonus-details-statistics-box">
                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t(bonus?.titleText) || (isDailyRewardBonus ? t('dailyRewards') || 'Daily Reward' : '--')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    ${bonus?.amount || 0}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('YouWillReceive')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {selectedCurrency && convertedAmount !== null
                      ? formatConvertedAmount(convertedAmount, selectedCurrency)
                      : '--'}

                    {bonus && <Typography component="span">≈ ${bonus.amount}</Typography>}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box className="bottom-text-box">
              <Typography variant="body1" className="info-text">
                <InfoIcon />
                This will be used for all future rewards.
              </Typography>
            </Box>

            <Box className="claim-bonus-btn-box">
              <CustomButton buttonType="tertiary" fullWidth onClick={onClose} disabled={isSubmitting}>
                {t('cancel') || 'Cancel'}
              </CustomButton>

              <CustomButton
                buttonType="primary"
                fullWidth
                onClick={handleConfirm}
                disabled={!selectedCurrency || isSubmitting}
                endIcon={isBonusClaiming ? <CircularProgress size={16} color="tertiary" /> : null}
              >
                {isBonusClaiming ? t('claiming') : t('claim')}
              </CustomButton>
            </Box>
          </Box>
        </Box>
      </ClaimBonusModalWrapper>
    </CustomModalDialog>
  );
};

export default ClaimBonusModal;
