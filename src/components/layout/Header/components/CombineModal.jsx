import React, { useState } from 'react';
import { Typography, Box } from '@mui/material';
import { Trans, useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useDispatch } from 'react-redux';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import CustomGameCard from '../../../Common_UI/CustomGameCard';
import GoldCoinsIcons from '../../../../assets/icons/GoldCoinsIcons';
import { CombineModalWrapper } from '../style';
import { getUpdateNotificationStart } from '../../../../redux-saga/notifications/notifications.redux';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const CombineModal = ({ open, setOpen, data }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const { payload } = data || {};

  const onClickGame = (game) => {
    navigate(`/casino/play-game/${game?.aggregatorName}/${game?.gameSubCategoryId}/${game?.gameId}`);
    setOpen(false);
  };

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handleClose = () => {
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        isRead: true,
      })
    );
    setOpen(false);
  };

  const onClickPlayNow = () => {
    dispatch(
      getUpdateNotificationStart({
        notificationId: data?.id,
        isRead: true,
      })
    );
    navigate('/casino');
    setOpen(false);
  };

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
                Congratulations!
              </Typography>
              <Typography variant="body1" className="para-text">
                Free Spins & Bonus Activated
              </Typography>
            </Box>

            <Typography variant="body1" className="info-text">
              Enjoy your free spins and bonus-start playing now.
            </Typography>

            <Box className="list-text-wrap">
              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  Free Spins Available
                </Typography>
                <Typography component="span" className="detail-text">
                  20 Spins
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  Key Rules
                </Typography>
                <Typography component="span" className="detail-text">
                  <Typography component="span" className="max-bet-text">
                    Max bet: <strong> $5</strong>
                  </Typography>
                  Expires in <strong> 7 days</strong>
                </Typography>
              </Box>

              <Box className="list-text-box">
                <Typography component="span" className="label-text">
                  Total Balance
                </Typography>
                <Typography component="span" className="detail-text">
                  <Typography component="span" className="amount-wrappers">
                    <GoldCoinsIcons /> <strong>$2,000</strong>
                  </Typography>
                  <Typography component="span" className="d-block">
                    Initial deposit + Bonus
                  </Typography>
                </Typography>
              </Box>
            </Box>

            <Typography className="bonus-balance-para">
              Your deposit and bonus are now combined into your Bonus Balance
            </Typography>

            <Box className="combine-modal-accordion">
              <CustomAccordion
                panelId="panel1"
                expanded={expanded === 'panel1'}
                onChange={handleChange('panel1')}
                titleText="Eligibility for free spins"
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
                          // payload?.gameDetails?.thumbnailUrl?.s1 ||
                          // payload?.gameDetails?.thumbnailUrl?.s2 ||
        // import VipLevelUPModal from './components/VipLevelUPModal';                  // payload?.gameDetails?.thumbnailUrl?.s3 ||
                          // payload?.gameDetails?.thumbnailUrl?.s4 ||
                          // payload?.gameDetails?.thumbnailUrl ||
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
                    Wagering
                    <Typography component="span" className="chip-label">
                      Required
                    </Typography>
                  </>
                }
                accordionContent={<div>Custom JSX Content</div>}
              />
            </Box>

            {/* <TermsAndConditionsSection termsData={terms} noMargin /> */}
            {/* <Box className="key-rules-box">
                            <Typography component="span" className="label-text">Key Rules</Typography>
                            <Box className='key-rules-content'>
                                <Box className='keyrules-items-wrap'>
                                    <Typography variant="body1" className="key-rules-items">
                                        <MaxBetIcons />Max bet: $5
                                    </Typography>

                                    <Typography variant="body1" className="key-rules-items">
                                        <CalendorIcons />Expires in 7 days
                                    </Typography>
                                </Box>

                                <Box className='total-balance-box'>
                                    <Typography className='total-bal-title'>
                                        <span className='total-title'>Total Balance: <strong> $2,000</strong></span>
                                        <span className='regent-text'>Your Initial deposit + Bonus</span>
                                    </Typography>
                                </Box>
                            </Box>
                        </Box> */}

            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary" onClick={onClickPlayNow}>
                Start Playing
              </CustomButton>
            </Box>
            <Box className="bottom-text-box">
              <div className="link-text">{t('termsAndConditions')}</div>
            </Box>
          </Box>
        </Box>
      </CombineModalWrapper>
    </CustomModalDialog>
  );
};

export default CombineModal;
