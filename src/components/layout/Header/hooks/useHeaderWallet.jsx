import { useEffect, useMemo, useState } from 'react';
// import { CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { setSelectedCurrency } from '../../../../redux-saga/profile/profile.redux';
import {
  fetchFiatCurrencyDataStart,
  // getUserWalletsStart,
  setDefaultCurrencyStart,
  setDisplayInFiat,
  updateActiveWallet,
  updateWalletBalance,
} from '../../../../redux-saga/user/user.redux';
import { setLocalStorage } from '../../../../utils/storage';
import { formatCurrency } from '../../../../helpers/helper';
// import { updateCurrencyAmount } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
// import { EXCHANGE_RATE_POLLING_TIME } from '../../../../utils/constants';

const useWalletHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { modalContent, openAuthPopUp } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const {
    userWallets,
    activeWallet,
    walletAmount,
    displayInFiat,
    activeFiatWallet,
    getWalletsLoading,
    fiatCurrencyData,
    fiatCurrencyDataLoading,
  } = useSelector((state) => state.user);
  // removed xrp wallet display

  const blockedCurrencyCodes = ['XRP'];
  const isBlockedWallet = (wallet) =>
    blockedCurrencyCodes.includes((wallet?.Currency?.code || wallet?.currencyCode || '').toUpperCase());
  const sanitizedWallets = useMemo(
    () => (userWallets || []).filter((wallet) => !isBlockedWallet(wallet)),
    [userWallets]
  );

  const symbolMap = {
    bitcoin: 'BTC',
    ethereum: 'ETH',
    tether: 'USDT',
    'usd-coin': 'USDC',
    binancecoin: 'BNB',
    // ripple: 'XRP',
    cardano: 'ADA',
    dogecoin: 'DOGE',
    solana: 'SOL',
    tron: 'TRX',
    litecoin: 'LTC',
    'the-open-network': 'TON',
  };
  const [filteredWallets, setFilteredWallets] = useState(sanitizedWallets || []);
  const [nonZeroDisplay, setNonZeroDisplay] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  useEffect(() => {
    setFilteredWallets(sanitizedWallets);

    if (isBlockedWallet(activeWallet) && sanitizedWallets?.length) {
      const fallbackWallet = sanitizedWallets[0];
      setLocalStorage('currency', fallbackWallet);
      dispatch(updateActiveWallet(fallbackWallet));
    }
  }, [sanitizedWallets, activeWallet, dispatch]);

  const handleCurrencyItem = (selectedOption) => {
    const walletData = filteredWallets?.filter(
      (info) => info?.Currency?.code === selectedOption?.Currency?.code || selectedOption?.code
    );
    if (walletData?.length > 0) {
      setLocalStorage('currency', walletData[0]);
      if (walletData?.length > 0) {
        dispatch(
          setDefaultCurrencyStart({
            isFiat: false,
            currencyId: walletData[0]?.Currency?.id,
            toggleModal: false,
          })
        );
        dispatch(updateWalletBalance(Number(walletData[0]?.amount).toFixed(9)));
        setLocalStorage('activeWallet', walletData[0]);
        dispatch(updateActiveWallet(walletData[0]));
      }
    }
    setAnchorEl(null);
  };
  const handleOpen = (content) => {
    dispatch(setModalContent(content));
    dispatch(setOpenAuthPopup(true));
  };
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value) {
      const wallets = sanitizedWallets
        ?.filter((wallet) => !nonZeroDisplay || wallet?.amount > 0)
        ?.filter((wallet) => wallet.Currency.code.toLowerCase().includes(searchTerm.toLowerCase()));
      setFilteredWallets(wallets);
    } else {
      setFilteredWallets(sanitizedWallets);
    }
  };

  const handleFiatChange = (e) => {
    dispatch(setDisplayInFiat({ checked: e?.target?.checked }));
    // const localWallet = getLocalStorage('fiatCurrency');
    // if (activeWallet && activeFiatWallet) {
    //   dispatch(updateCurrencyAmount({ displayInFiat: e?.target?.checked, activeWallet, activeFiatWallet }));
    // }
    // if (!localWallet && e?.target?.checked) {
    //   handleOpen('DisplayInFiat');
    // }
  };

  useEffect(() => {
    if (displayInFiat) {
      dispatch(fetchFiatCurrencyDataStart());
    }
  }, [displayInFiat, dispatch]);

  const handleNonZeroDisplay = (e) => {
    const wallets = sanitizedWallets
      ?.filter((wallet) => !e?.target?.checked || wallet?.amount > 0)
      ?.filter((wallet) => wallet.Currency.code.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredWallets(wallets);

    setNonZeroDisplay(e?.target?.checked);
  };
  const currencyOptions =
    filteredWallets?.map((item) => ({
      title: item?.Currency?.name,
      value: item?.Currency?.code,
      icon: item?.Currency?.symbol,
      amount: Number(item?.amount).toFixed(2),
    })) || [];

  // useEffect(() => {
  //   let interval = 0;
  //   if (userData && isLoggedIn) {
  //     dispatch(getUserWalletsStart());

  //     interval = setInterval(() => {
  //       dispatch(getUserWalletsStart({ polling: true }));
  //     }, EXCHANGE_RATE_POLLING_TIME);
  //   }
  //   return () => {
  //     if (interval) {
  //       clearInterval(interval);
  //     }
  //   };
  // }, [dispatch, userData,isLoggedIn]);

  const handleCurrencyChange = (currencyCode) => {
    dispatch(setSelectedCurrency(currencyCode.value));
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const formattedFiatCurrencyData = Object.entries(fiatCurrencyData || {}).reduce((acc, [key, value]) => {
    const code = symbolMap[key];
    if (!code || blockedCurrencyCodes.includes(code)) return acc;
    if (value?.usd) {
      acc[code] = value.usd;
    }
    return acc;
  }, {});
  formattedFiatCurrencyData.USD = 1;
  formattedFiatCurrencyData.USDTERC20 = 1;

  const bonusWallet = (filteredWallets || []).find(
    (w) => (w?.Currency?.code || w?.currencyCode || '').toUpperCase() === 'BONUS'
  );
  const freeBetWallet = (filteredWallets || []).find(
    (w) => (w?.Currency?.code || w?.currencyCode || '').toUpperCase() === 'FREE_BET'
  );

  const getDisplayAmount = (wallet) => {
    const rawAmount = parseFloat(wallet?.amount || '0');

    // if (displayInFiat) {
    // if (fiatCurrencyDataLoading) return <CircularProgress size={14} thickness={4} sx={{ ml: 1 }} />;
    // const code = (wallet?.Currency?.code || wallet?.currencyCode || '').toUpperCase();
    // const rate = formattedFiatCurrencyData?.[code] || 0;
    // const converted = rate ? rawAmount * rate : rawAmount;
    // console.log({wallet,code, rate, converted, rawAmount})
    // return `${Number(converted).toFixed(2)}`;
    // }
    return formatCurrency(rawAmount);
  };

  return {
    t,
    currencyOptions,
    modalContent,
    openAuthPopUp,
    filteredWallets,
    handleOpen,
    userData,
    walletAmount,
    displayInFiat,
    getWalletsLoading,
    activeWallet,
    activeFiatWallet,
    nonZeroDisplay,
    handleCurrencyChange,
    handleNonZeroDisplay,
    handleCurrencyItem,
    handleSearchChange,
    handleFiatChange,
    handleClick,
    open,
    setAnchorEl,
    fiatCurrencyDataLoading,
    formattedFiatCurrencyData,
    bonusWallet,
    freeBetWallet,
    getDisplayAmount,
  };
};

export default useWalletHooks;
