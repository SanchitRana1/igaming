import React, {
  useCallback,
  // useState,
} from 'react';
import { Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import Decimal from 'decimal.js-light';
import dayjs from 'dayjs';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { startCase } from 'lodash';
// import { t } from 'i18next';
import { t } from 'i18next';
import CustomModalDialog from '../../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../../../components/Common_UI/CustomButton/CustomButton';
// import CustomTextField from '../../../../../components/Common_UI/CustomTextField/CustomTextField';
import { openErrorToaster } from '../../../../../network/interceptors/handlers/toaster.helpers';
import CustomGameCard from '../../../../../components/Common_UI/CustomGameCard';
// import { formatCurrencyWithComma } from '../../../../../helpers/helper';
import CustomCopyButton from '../../../../../components/UI-kit/CustomCopyButton';
import CasinoBetDetailsModalWrapper from './style';
import i18n from '../../../../../translation';

const CasinoBetDetailsModal = ({ open, onClose, bet }) => {
  // const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const betIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('bet'));
  const betObj = betIndex !== -1 ? bet?.betInfo?.[betIndex] || null : null;
  const winIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('win'));
  const winObj = winIndex !== -1 ? bet?.betInfo?.[winIndex] || null : null;
  const multiplierVal = winObj
    ? new Decimal(Number(winObj?.amount || 0)).dividedBy(Number(betObj?.amount || 1)).toFixed(2)
    : 0;
  const { activeWallet } = useSelector((state) => state.user);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const anonymous = '/assets/images/svg-images/anonymous.svg';

  const navigate = useNavigate();
  // Helper function to clean game name by removing underscores and hyphens
  const cleanGameName = (gameName) => {
    if (!gameName) return '';
    return gameName.replace(/[_-]/g, ' ');
  };
  const onGamePlayRedirect = useCallback(
    (game) => {
      // const isBonusCurrencyRestricted = activeWallet?.Currency?.code === 'BONUS' && environment === 'production';
      const isBonusCurrencyRestricted = false;
      if (isLoggedIn) {
        if (game?.casinogameid && (activeWallet?.Currency?.code === 'FREE_BET' || isBonusCurrencyRestricted)) {
          openErrorToaster({
            message: isBonusCurrencyRestricted ? t('bonusCurrencyUnavailable') : t('InvalidCurrency'),
          });
          return;
        }
        navigate(
          `/casino/play-game/${game?.GameAggregator?.name?.en}/${game?.gameSubCategoryId}/${game?.casinoGameId}`
        );
        return; // Explicit return
      }

      openErrorToaster({ message: t('loginFirstPlay') });
    },
    [isLoggedIn, navigate, activeWallet]
    // , environment
  );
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
      customModalDialog="bet-details-modal-dialog"
    >
      <CasinoBetDetailsModalWrapper>
        <Box className="bet-details-wrap">
          <Box className="bet-details-box">
            <Box className="game-card-box">
              <CustomGameCard
                gameImgSrc={
                  bet?.thumbnailUrl?.s4 ||
                  bet?.thumbnailUrl?.s3 ||
                  bet?.thumbnailUrl?.s2 ||
                  bet?.thumbnailUrl?.s1 ||
                  bet?.thumbnailUrl
                }
                // noPlayBtn
              />
            </Box>

            <Box className="text-box">
              <Box className="inner-text-box">
                <Typography variant="h5" className="game-name-text">
                  {startCase(cleanGameName(bet?.gameName?.[i18n?.language] || bet?.gameName?.en))}
                </Typography>
                <Typography variant="h6" className="game-provider-text">
                  {startCase(bet?.subCategoryName?.en) || bet?.gameName?.[i18n?.language]}
                </Typography>
              </Box>

              <Box className="inner-text-box">
                {bet?.roundId && (
                  <Typography variant="h6" className="bet-text">
                    {t('betId')}:
                    <Typography className="id-text">
                      <Typography component="span">{bet?.roundId}</Typography>
                      <CustomCopyButton data={bet?.roundId} message="Bet ID Copied" />
                    </Typography>
                  </Typography>
                )}

                <Typography variant="h6" className="bet-text">
                  {t('placedBy')}:
                  <Typography className="level-chip">
                    {bet?.isPrivate ? (
                      <p className="hidden">
                        <img src={anonymous} alt="anonymous" />
                        Hidden
                      </p>
                    ) : (
                      <>
                        <img src={bet?.vipImageUrl} alt="Level" />
                        {bet?.username || 'Rank999'}
                      </>
                    )}
                  </Typography>
                  on
                  <Typography className="date-time-text">
                    {dayjs(betObj?.createdAt).format('YYYY-MM-DD HH:mm')}
                  </Typography>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className="bet-details-statistics-box">
          <Box className="text-box">
            <Typography component="span" className="label-text">
              {t('bet')}
            </Typography>
            <Typography variant="h6" className="text">
              <img src={betObj?.currencySymbol} alt="" />
              {betObj?.amount}
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              {t('multiplier')}
            </Typography>
            <Typography variant="h6" className="text">
              {multiplierVal}x
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              {t('payout')}
            </Typography>
            <Typography variant="h6" className="text">
              <img src={betObj?.currencySymbol} alt="" />
              {Number(winObj ? winObj?.amount : 0).toFixed(2)}
            </Typography>
          </Box>
        </Box>

        <Box className="bet-details-form-box">
          {/* <CustomTextField
            inputType="textField"
            inputLabel="Risk"
            placeholder="Risk type"
            // value={name}
            // onChange={(e) => setName(e.target.value)}
          /> */}

          <CustomButton
            buttonType="primary"
            fullWidth
            onClick={() => {
              onGamePlayRedirect(bet);
              onClose();
            }}
          >
            {t('play')} {cleanGameName(bet?.gameName?.[i18n?.language] || bet?.gameName?.en)}
          </CustomButton>

          {/* <CustomTextField
            inputType="selectField"
            value={riskOption}
            onChange={(e) => setRiskOption(e.target.value)}
            options={riskOptions}
          /> */}
        </Box>
      </CasinoBetDetailsModalWrapper>
    </CustomModalDialog>
  );
};

export default CasinoBetDetailsModal;
