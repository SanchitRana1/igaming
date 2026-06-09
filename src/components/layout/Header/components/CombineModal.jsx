import React, { useCallback, useEffect, useState } from 'react';
import { Typography, Box, Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material';
import { Trans, useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useDispatch, useSelector } from 'react-redux';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import CustomGameCard from '../../../Common_UI/CustomGameCard';
import GoldCoinsIcons from '../../../../assets/icons/GoldCoinsIcons';
import InfoIcon from '../../../../assets/icons/Info';
import { CombineModalWrapper } from '../style';
import { getUpdateNotificationStart } from '../../../../redux-saga/notifications/notifications.redux';
import { formatCurrencyComma, getDaysLeft } from '../../../../helpers/helper';
import {
  setDefaultCurrencyStart,
  updateActiveWallet,
  updateWalletBalance,
} from '../../../../redux-saga/user/user.redux';
import { setLocalStorage } from '../../../../utils/storage';
import { updateProfileStart } from '../../../../redux-saga/profile/profile.redux';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const CombineModal = ({ open, setOpen, data }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const { payload } = data || {};
  const { amountToWager, maxBet, expireDate, totalAmount, totalSpins } = payload || {};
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
    updateNotificationRead();
    handleUpdateProfileCurrency();
    setOpen(false);
  };

  const onClickGame = (game) => {
    // updateNotificationRead();
    // handleUpdateProfileCurrency();
    // setOpen(false);
    handleClose();
    navigate(`/casino/play-game/${game?.aggregatorName}/${game?.gameSubCategoryId}/${game?.gameId}`);
  };
  const onClickPlayNow = () => {
    // updateNotificationRead();
    // handleUpdateProfileCurrency();
    // setOpen(false);
    handleClose();
    navigate('/casino');
  };

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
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
    // updateNotificationRead();
    // setOpen(false);
    handleClose();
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
      customModalDialog="combineModalDialog"
    >
      <CombineModalWrapper>
        <Box className="combine-modal-wrap">
          <Box className="combine-modal-box">
            <Box className="combine-modal-banner-wrap">
              <Box className="banner-box">
                <img src={`${imgPath}StartImg.webp`} alt="Icon" />
              </Box>
            </Box>

            <Box className="title-text-box">
              <Typography variant="h6" className="title-text">
                {t('combineModalTitle')}
              </Typography>
              <Typography variant="body1" className="para-text">
                {t('combineModalSubtitle')}
              </Typography>
            </Box>

            <Typography variant="body1" className="info-text">
              {t('combineModalInfo')}
            </Typography>

            <Box className="list-text-wrap">
              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  {t('freeSpinsAvailableLabel')}
                </Typography>
                <Typography component="span" className="detail-text">
                  {totalSpins || 0} {t('spins')}
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  {t('keyRules')}
                </Typography>
                <Typography component="span" className="detail-text">
                  <Typography component="span" className="max-bet-text">
                    <Trans
                      i18nKey="maxBetInfo"
                      values={{ amount: formatCurrencyComma(maxBet) }}
                      components={{ strong: <strong /> }}
                    />
                  </Typography>
                  <Trans i18nKey="expiresInInfo" values={{ days: expiryDate }} components={{ strong: <strong /> }} />
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  {t('TotalBalance')}
                </Typography>
                <Typography component="span" className="detail-text">
                  <Typography component="span" className="amount-wrappers">
                    <GoldCoinsIcons /> <strong>{formatCurrencyComma(totalAmount)}</strong>
                  </Typography>
                  <Typography component="span" className="d-block">
                    {t('initialDepositBonusInfo')}
                  </Typography>
                </Typography>
              </Box>
            </Box>

            <Typography className="bonus-balance-para">{t('welcomeBonusActivatedDesc')}</Typography>

            <Box className="combine-modal-accordion">
              <CustomAccordion
                panelId="panel1"
                expanded={expanded === 'panel1'}
                onChange={handleChange('panel1')}
                titleText={t('eligibilityForFreeSpins')}
                accordionContent={
                  <Box className="banner-wrap">
                    <Typography variant="h6" className="banner-text">
                      <Trans
                        i18nKey="freeSpinsBannerText"
                        components={{
                          highlight: <Typography component="span" />,
                        }}
                      />
                    </Typography>

                    <Box className="game-card-box">
                      <CustomGameCard
                        onGamePlayRedirect={onClickGame}
                        game={payload?.gameDetails}
                        gameImgSrc={
                          payload?.gameDetails?.thumbnailUrl?.s1 ||
                          payload?.gameDetails?.thumbnailUrl?.s2 ||
                          payload?.gameDetails?.thumbnailUrl?.s3 ||
                          payload?.gameDetails?.thumbnailUrl?.s4 ||
                          payload?.gameDetails?.thumbnailUrl ||
                          `${imgPath}default-game-img.webp`
                        }
                      />
                    </Box>
                  </Box>
                }
              />

              <CustomAccordion
                panelId="panel2"
                expanded={expanded === 'panel2'}
                onChange={handleChange('panel2')}
                titleText={
                  <>
                    {t('wageringRequired')}
                    {/* <Typography component="span" className="chip-label">
                    </Typography> */}
                  </>
                }
                accordionContent={
                  <Box className="wagering-list-text-wrap">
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
                }
              />
            </Box>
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
            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary" onClick={onClickPlayNow}>
                {t('startPlaying')}
              </CustomButton>
            </Box>
            <Box className="bottom-text-box">
              {/* <div className="link-text">{t('termsAndConditions')}</div> */}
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
      </CombineModalWrapper>
    </CustomModalDialog>
  );
};

export default CombineModal;
