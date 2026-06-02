import React from 'react';
import { Typography, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import InfoIcon from '@assets/icons/Info';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { BonusClaimModalWrapper } from '../style';

const BrandLogo = '/assets/images/stock-images/brand-logo-white.webp';
const MoneyImg = '/assets/images/stock-images/earnings-claimed-money-img.webp';

const BonusClaimModal = ({ open = false, setOpen }) => {
    const { t } = useTranslation();

    const handleClose = () => {
        setOpen(false);
    };

    const handleStartPlaying = () => {
        // Logic for start playing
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
            customModalDialog="bonusclaim-modal-dialog"
        >
            <BonusClaimModalWrapper>
                <Box className="bonus-claim-wrap">
                    <Box className="bonus-claim-box">
                        <Box className="bonus-claim-banner-wrap">
                            <Box className="bonus-claim-banner-box">
                                <img src={MoneyImg} alt="Bonus" />
                            </Box>
                        </Box>

                        <Box className="title-text-box">
                            <Typography variant="h6" className="title-text">
                                {t('Cash Bonus Claimed')}
                            </Typography>
                        </Box>

                        <Box className="bonus-amount-box">
                            <Box className="amount-item">
                                <Typography className="label">{t('Bonus Amount')}</Typography>
                                <Box className="value-row">
                                    {t('Bonus value:')} <span className="value">$5 Bonus</span>
                                </Box>
                            </Box>
                            <Box className="amount-item" sx={{ textAlign: 'right' }}>
                                <Box className="value-row" sx={{ justifyContent: 'flex-end', marginTop: 'auto' }}>
                                    {t('Currency type:')} <span className="value">$5 Bonus</span>
                                </Box>
                            </Box>
                        </Box>

                        <Box className="rollover-requirement-box">
                            <Typography className="rollover-title">{t('Rollover Requirement')}</Typography>
                            <Box className="requirement-grid">
                                <Box className="requirement-item">
                                    <Typography className="item-label">{t('Bonus')}</Typography>
                                    <Typography className="item-value">$5</Typography>
                                </Box>
                                <Box className="requirement-item">
                                    <Typography className="item-label">{t('Rollover')}</Typography>
                                    <Typography className="item-value">15x</Typography>
                                </Box>
                                <Box className="requirement-item">
                                    <Typography className="item-label">{t('Required Wagering')}</Typography>
                                    <Typography className="item-value">$75</Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Box className="info-text-row">
                            <InfoIcon />
                            <Typography variant="body2">
                                {t('Make a minimum deposit of $10 to activate this bonus.')}
                            </Typography>
                        </Box>

                        <Box className="btn-box">
                            <CustomButton fullWidth buttonType="primary" onClick={handleStartPlaying}>
                                {t('Start Playing')}
                            </CustomButton>
                        </Box>

                        <Box className="terms-link-box">
                            <Typography className="terms-link">{t('Terms & conditions')}</Typography>
                        </Box>
                    </Box>
                </Box>
            </BonusClaimModalWrapper>
        </CustomModalDialog>
    );
};

export default BonusClaimModal;