import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { Trans, useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
// import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomGameCard from '../../Common_UI/CustomGameCard';
import FreeSpinModalWrapper from './style';
import { getUpdateNotificationStart } from '../../../redux-saga/notifications/notifications.redux';
import { setDefaultCurrencyStart, updateActiveWallet, updateWalletBalance } from '../../../redux-saga/user/user.redux';
import { setLocalStorage } from '../../../utils/storage';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
// import InfoIcon from '../../../assets/icons/Info';

const imgPath = '/assets/images/stock-images/';

const FreeSpinModal = ({ open, setOpen, data, onDepositClick }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userWallets } = useSelector((state) => state.user);
  const { payload } = data || {};

  function updateNotificationRead() {
    if (!data?.id) return;
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        isRead: true,
      })
    );
  }
  const handleClose = () => {
    updateNotificationRead();
    setOpen(false);
  };

  const onClickGame = (game) => {
    updateNotificationRead();
    navigate(`/casino/play-game/${game?.aggregatorName}/${game?.gameSubCategoryId}/${game?.gameId}`);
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

  useEffect(() => {
    if (!open) return;

    handleCombineBonusWallet();
  }, [open, userWallets]);

  return (
    <>
      {/* <CustomButton buttonType="secondary" onClick={() => setOpen(true)}>
        Free Spin
      </CustomButton> */}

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
        customModalDialog="free-spin-modal-dialog"
      >
        <FreeSpinModalWrapper>
          <Box className="free-spin-wrap">
            <Box className="free-spin-box">
              <Box className="character-img-box">
                <img src={`${imgPath}free-spin-character-img.webp`} alt="Icon" />
              </Box>

              <Box className="title-text-box">
                <Typography variant="h6" className="title-text">
                  {t('freeSpinsTitle')}
                </Typography>
                <Typography variant="body1" className="para-text">
                  <Trans
                    i18nKey={
                      data?.type === 'FREE_SPIN_PENDING' ? 'freeSpinsMinDepositDescription' : 'freeSpinsDescription'
                    }
                    values={{ amount: `$${payload?.minDepositAmount}` }}
                    components={{
                      highlight: <Typography component="span" />,
                    }}
                  />
                </Typography>
              </Box>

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
                    // noPlayBtn
                  />
                </Box>
              </Box>

              <Box className="free-spin-details-statistics-box">
                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('freeSpinsPerDay')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {payload?.spinPerDay} {t('spins')}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('freeSpinsValuePerSpinLabel')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    ${}
                    {payload?.valuePerSpin}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('freeSpinsTotalValueLabel')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    <img src={`${imgPath}betski-coin.webp`} alt="" />
                    {payload?.totalSpins}
                  </Typography>
                </Box>
              </Box>
              {data?.type === 'FREE_SPIN_PENDING' && (
                <Box className="btn-box">
                  <CustomButton
                    fullWidth
                    buttonType="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClose();
                      onDepositClick(e);
                    }}
                  >
                    {t('makeADeposit')}
                  </CustomButton>
                </Box>
              )}

              {/* <Box className="bottom-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  {t('freeSpinsInfoText')}
                </Typography>
              </Box> */}
            </Box>
          </Box>
        </FreeSpinModalWrapper>
      </CustomModalDialog>
    </>
  );
};

export default FreeSpinModal;
