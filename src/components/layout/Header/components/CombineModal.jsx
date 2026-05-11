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
import InfoIcon from '../../../../assets/icons/Info';
import { CombineModalWrapper } from '../style';
import { getUpdateNotificationStart } from '../../../../redux-saga/notifications/notifications.redux';
import { formatCurrencyComma, getDaysLeft } from '../../../../helpers/helper';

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
                                {t('startPlaying')}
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
