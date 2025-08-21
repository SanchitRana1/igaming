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
import CustomButtonIcon from '../../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CopyIcon from '../../../../../assets/icons/Copy';
// import { formatCurrencyWithComma } from '../../../../../helpers/helper';
import CopyToClipboard from '../../../../../components/UI-kit/CustomCopy';
import CasinoBetDetailsModalWrapper from './style';

const CasinoBetDetailsModal = ({ open, onClose, bet }) => {
  const betIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('bet'));
  const betObj = betIndex !== -1 ? bet?.betInfo?.[betIndex] || null : null;
  const winIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('win'));
  const winObj = winIndex !== -1 ? bet?.betInfo?.[winIndex] || null : null;
  const multiplierVal = winObj
    ? new Decimal(Number(winObj?.amount || 0)).dividedBy(Number(betObj?.amount || 1)).toFixed(2)
    : 0;
  const { isLoggedIn } = useSelector((state) => state?.user);
  const navigate = useNavigate();
  // console.log("bet",bet)
  const onGamePlayRedirect = useCallback(
    (game) => {
      if (isLoggedIn) {
        navigate(`/casino/play-game/${game?.gamesubcategoryid}/${game?.casinogameid}`);
        return; // Explicit return
      }

      openErrorToaster({ message: t('loginFirstPlay') });
    },
    [isLoggedIn, navigate]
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
                gameImgSrc={bet?.thumbnailUrl}
                // noPlayBtn
              />
            </Box>

            <Box className="text-box">
              <Box className="inner-text-box">
                <Typography variant="h5" className="game-name-text">
                  {startCase(bet?.gameName?.en)}
                </Typography>
                <Typography variant="h6" className="game-provider-text">
                  {startCase(bet?.subCategoryName?.en)}
                </Typography>
              </Box>

              <Box className="inner-text-box">
                <Typography variant="h6" className="bet-id-text">
                  Bet ID:
                  <Typography className="id-text">
                    <Typography component="span">a12f3c45-9b7e-4e2d-8c1f-9d6a8e7f4b23</Typography>
                    <CustomButtonIcon>
                      <CopyIcon />
                    </CustomButtonIcon>
                  </Typography>
                </Typography>

                <Typography variant="h6" className="bet-text">
                  Placed by:
                  <Typography className="level-chip">
                    <img src={bet?.vipImageUrl} alt="Level" />
                    {bet?.username || 'Rank999'}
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

        {bet?.roundId && (
          <Box sx={{ textAlign: 'center', my: 1 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}
            >
              Bet ID: {bet?.roundId}
              <CopyToClipboard data={bet?.roundId} message="Bet ID Copied" />
            </Typography>
          </Box>
        )}

        <Box className="bet-details-statistics-box">
          <Box className="text-box">
            <Typography component="span" className="label-text">
              Bet
            </Typography>
            <Typography variant="h6" className="text">
              <img src={betObj?.currencySymbol} alt="" />
              {betObj?.amount}
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              Multiplier
            </Typography>
            <Typography variant="h6" className="text">
              {multiplierVal}x
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="label-text">
              Payout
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
            Play {bet?.gameName?.en}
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
