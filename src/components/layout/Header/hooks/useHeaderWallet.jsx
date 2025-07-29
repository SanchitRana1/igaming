import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { setSelectedCurrency } from '../../../../redux-saga/profile/profile.redux';
import {
  // getUserWalletsStart,
  setDefaultCurrencyStart,
  setDisplayInFiat,
  updateActiveWallet,
  updateWalletBalance,
} from '../../../../redux-saga/user/user.redux';
import { setLocalStorage } from '../../../../utils/storage';
// import { updateCurrencyAmount } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
// import { EXCHANGE_RATE_POLLING_TIME } from '../../../../utils/constants';

const useWalletHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { modalContent, openAuthPopUp } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { userWallets, activeWallet, walletAmount, displayInFiat, activeFiatWallet, getWalletsLoading } = useSelector(
    (state) => state.user
  );
  const [filteredWallets, setFilteredWallets] = useState(userWallets || []);
  const [nonZeroDisplay, setNonZeroDisplay] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    setFilteredWallets(userWallets);
  }, [userWallets, activeWallet]);

  const handleCurrencyItem = (selectedOption) => {
    const walletData = filteredWallets?.filter((info) => info?.Currency?.code === selectedOption?.Currency?.code);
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
        dispatch(updateWalletBalance(Number(walletData[0]?.totalAmount).toFixed(9)));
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
      const wallets = userWallets
        ?.filter((wallet) => !nonZeroDisplay || wallet?.totalAmount > 0)
        ?.filter((wallet) => wallet.Currency.code.toLowerCase().includes(searchTerm.toLowerCase()));
      setFilteredWallets(wallets);
    } else {
      setFilteredWallets(userWallets);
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

  const handleNonZeroDisplay = (e) => {
    const wallets = userWallets
      ?.filter((wallet) => !e?.target?.checked || wallet?.totalAmount > 0)
      ?.filter((wallet) => wallet.Currency.code.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredWallets(wallets);

    setNonZeroDisplay(e?.target?.checked);
  };
  const currencyOptions =
    filteredWallets?.map((item) => ({
      title: item?.Currency?.name,
      value: item?.Currency?.code,
      icon: item?.Currency?.symbol,
      amount: Number(item?.totalAmount).toFixed(2),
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
  };
};

export default useWalletHooks;
