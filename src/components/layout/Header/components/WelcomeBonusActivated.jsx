import React, { useCallback, useEffect, useState } from 'react';
import { Typography, Box, Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useDispatch, useSelector } from 'react-redux';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
// import LogoWhite2 from '../../../../../public/assets/images/stock-images/logo_white_2.webp';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import InfoIcon from '../../../../assets/icons/Info';
import { WelcomeBonusActivatedModalWrapper } from '../style';
import MaxBetIcons from '../../../../assets/icons/MaxBetIcons';
import CalendorIcons from '../../../../assets/icons/CalendorIcons';
import GoldCoinsIcons from '../../../../assets/icons/GoldCoinsIcons';
import { formatCurrencyComma, getDaysLeft } from '../../../../helpers/helper';
import { getUpdateNotificationStart } from '../../../../redux-saga/notifications/notifications.redux';
import {
  setDefaultCurrencyStart,
  updateActiveWallet,
  updateWalletBalance,
} from '../../../../redux-saga/user/user.redux';
import { setLocalStorage } from '../../../../utils/storage';
import { updateProfileStart } from '../../../../redux-saga/profile/profile.redux';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const WelcomeBonusActivated = ({ open, setOpen, data }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { maxBet, amountToWager, totalAmount, expireDate } = data?.payload || {};
  const expiryDate = getDaysLeft(expireDate);
  const { userWallets } = useSelector((state) => state.user);
  const { isUpdateProfileLoader } = useSelector((state) => state.profile || {});
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const handleUpdateProfileCurrency = () => {
    if (!selectedCurrency) return;
    dispatch(
      updateProfileStart({
        currencyCode: selectedCurrency,
        noMsg: true,
      })
    );
  };

  const updateNotificationRead = useCallback(() => {
    if (!data?.id) return;
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        isRead: true,
      })
    );
  }, [dispatch, data?.id]);

  const handleClose = () => {
    // dispatch(
    //   getUpdateNotificationStart({
    //     notificationId: data?.id,
    //     isRead: true,
    //   })
    // );
    updateNotificationRead();
    handleUpdateProfileCurrency();
    setOpen(false);
  };

  const onclickPlayNow = () => {
    // dispatch(
    //   getUpdateNotificationStart({
    //     notificationId: data?.id,
    //     isRead: true,
    //   })
    // );
    updateNotificationRead();
    handleUpdateProfileCurrency();
    navigate('/casino');
    setOpen(false);
  };

  const handleCombineBonusWallet = () => {
    const bonusWalletData = userWallets?.find(
      (wallet) => (wallet?.Currency?.code || wallet?.currencyCode || '').toUpperCase() === 'BONUS'
    );

    if (!bonusWalletData) return;

    dispatch(
      setDefaultCurrencyStart({
        isFiat: false,
        currencyId: bonusWalletData?.Currency?.id,
        toggleModal: false,
      })
    );

    dispatch(updateWalletBalance(Number(bonusWalletData?.amount).toFixed(9)));

    setLocalStorage('currency', bonusWalletData);
    setLocalStorage('activeWallet', bonusWalletData);

    dispatch(updateActiveWallet(bonusWalletData));
  };

  const handleTermsAndCondition = () => {
    updateNotificationRead();
    setOpen(false);
    navigate('/cms/welcome-bonus-terms-conditions');
  };

  useEffect(() => {
    if (!open) return;

    handleCombineBonusWallet();
  }, [open, userWallets]);

  return (
    <CustomModalDialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent={
        <Box className="brand-logo-box">
          <img src={BrandLogo} alt="Brand Logo" />
        </Box>
      }
      customModalDialog="welcombonus-modal-dialog"
    >
      <WelcomeBonusActivatedModalWrapper>
        <Box className="welcome-bonus-activated-wrap">
          <Box className="welcome-bonus-activated-box">
            <Box className="banner-wrap">
              <Box className="banner-box">
                <img src={`${imgPath}free-bet-banner-character-img.webp`} alt="Icon" />
              </Box>
            </Box>

            <Box className="title-text-box">
              <Typography variant="h6" className="title-text">
                {t('welcomeBonusActivated')}
              </Typography>
              <Typography variant="body1" className="para-text">
                {t('welcomeBonusActivatedDesc')}.
              </Typography>
            </Box>

            <Typography variant="body1" className="info-text">
              <InfoIcon />
              {t('welcomeBonusActivatedInfo')}
            </Typography>

            <Box className="list-text-wrap">
              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  {t('wageringRequired')}
                </Typography>
                <Typography component="span" className="detail-text">
                  {formatCurrencyComma(amountToWager)}
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  {t('progressInfo')}
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  {t('fundsLockedInfo')}
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  {t('wageringBeforeWithdrawingInfo')}
                </Typography>
              </Box>
            </Box>

            {/* <TermsAndConditionsSection termsData={terms} noMargin /> */}
            <Box className="key-rules-box">
              <Typography component="span" className="label-text">
                {t('keyRules')}
              </Typography>
              <Box className="key-rules-content">
                <Box className="keyrules-items-wrap">
                  <Typography variant="body1" className="key-rules-items">
                    <MaxBetIcons />
                    {/* {t('maxBetInfo', { amount: formatCurrencyComma(maxBet) })} */}
                    <Trans
                      i18nKey="maxBetInfo"
                      values={{ amount: formatCurrencyComma(maxBet) }}
                      components={{ strong: <strong /> }}
                    />
                  </Typography>

                  <Typography variant="body1" className="key-rules-items">
                    <CalendorIcons />
                    <Trans i18nKey="expiresInInfo" values={{ days: expiryDate }} components={{ strong: <strong /> }} />
                  </Typography>
                </Box>

                <Box className="total-balance-box">
                  <GoldCoinsIcons />
                  <Typography className="total-bal-title">
                    <span className="total-title">
                      <Trans
                        i18nKey="totalBalanceInfo"
                        values={{ amount: formatCurrencyComma(totalAmount) }}
                        components={{ strong: <strong /> }}
                      />
                    </span>
                    <span className="regent-text">{t('initialDepositBonusInfo')}</span>
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* {userData && ( */}
            <Box className="currency-select-box">
              <Typography component="span" className="label-text">
                {t('chooseCurrencyForBonuses') || 'Claim Bonus Currency'}
              </Typography>
              <FormControl>
                <RadioGroup
                  row
                  value={selectedCurrency || 'USD'}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  name="welcome-bonus-currency"
                >
                  <FormControlLabel value="USD" control={<Radio />} label="USD" disabled={isUpdateProfileLoader} />
                  <FormControlLabel value="USDT" control={<Radio />} label="USDT" disabled={isUpdateProfileLoader} />
                </RadioGroup>
              </FormControl>
            </Box>
            {/* )} */}

            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary" onClick={onclickPlayNow} disabled={isUpdateProfileLoader}>
                {t('startPlaying')}
              </CustomButton>
            </Box>
            <Box className="bottom-text-box">
              {/* <div className="link-text" >{t('termsAndConditions')}</div> */}
              <div
                className="link-text"
                onClick={handleTermsAndCondition}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleTermsAndCondition();
                  }
                }}
              >
                {t('termsAndConditions')}
              </div>
            </Box>
          </Box>
        </Box>
      </WelcomeBonusActivatedModalWrapper>
    </CustomModalDialog>
  );
};

export default WelcomeBonusActivated;
