import React from 'react';
import { Typography, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
// import LogoWhite2 from '../../../../../public/assets/images/stock-images/logo_white_2.webp';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import InfoIcon from '../../../../assets/icons/Info';
import { WelcomeBonusActivatedModalWrapper } from '../style';
import MaxBetIcons from '../../../../assets/icons/MaxBetIcons';
import CalendorIcons from '../../../../assets/icons/CalendorIcons';
import GoldCoinsIcons from '../../../../assets/icons/GoldCoinsIcons';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const WelcomeBonusActivated = ({ open = false, onClose }) => {
  const { t } = useTranslation();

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
                Welcome Bonus Activated
              </Typography>
              <Typography variant="body1" className="para-text">
                Your deposit and bonus are now combined into your Bonus Balance
              </Typography>
            </Box>

            <Typography variant="body1" className="info-text">
              <InfoIcon />
              Your funds are locked under bonus conditions, You must complete wagering before withdrawing
            </Typography>

            <Box className="list-text-wrap">
              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  Wagering Required:
                </Typography>
                <Typography component="span" className="detail-text">
                  $2,000
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  You will see your progress after you start playing.
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  Your funds are locked under bonus conditions.
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  You must complete wagering before withdrawing.
                </Typography>
              </Box>
            </Box>

            {/* <TermsAndConditionsSection termsData={terms} noMargin /> */}
            <Box className="key-rules-box">
              <Typography component="span" className="label-text">
                Key Rules
              </Typography>
              <Box className="key-rules-content">
                <Box className="keyrules-items-wrap">
                  <Typography variant="body1" className="key-rules-items">
                    <MaxBetIcons />
                    Max bet: $5
                  </Typography>

                  <Typography variant="body1" className="key-rules-items">
                    <CalendorIcons />
                    Expires in 7 days
                  </Typography>
                </Box>

                <Box className="total-balance-box">
                  <GoldCoinsIcons />
                  <Typography className="total-bal-title">
                    <span className="total-title">
                      Total Balance: <strong> $2,000</strong>
                    </span>
                    <span className="regent-text">Your Initial deposit + Bonus</span>
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary">
                Start Playing
              </CustomButton>
            </Box>
            <Box className="bottom-text-box">
              <div className="link-text">{t('termsAndConditions')}</div>
            </Box>
          </Box>
        </Box>
      </WelcomeBonusActivatedModalWrapper>
    </CustomModalDialog>
  );
};

export default WelcomeBonusActivated;
