import React from 'react';
import { Typography, Box } from '@mui/material';
// import { useTranslation } from 'react-i18next';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
// import LogoWhite2 from '../../../../../public/assets/images/stock-images/logo_white_2.webp';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { RaceWinnerModalWrapper } from '../style';
import GoldCoinsIcons from '../../../../assets/icons/GoldCoinsIcons';
import CupsIcons from '../../../../assets/icons/CupsIcons';
import DataBaseIcons from '../../../../assets/icons/DataBaseIcons';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const RaceWinner = ({ open = false, onClose }) => {
    // const { t } = useTranslation();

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
            <RaceWinnerModalWrapper>
                <Box className="race-winner-wrap">
                    <Box className="race-winner-box">
                        <Box className="race-winner-banner-wrap">
                            <Box className="race-winner-banner-box">
                                <img src={`${imgPath}race-winner-bg.webp`} alt="Icon" />
                            </Box>
                        </Box>

                        <Box className="rw-rw-title-text-box">
                            <Typography variant="h6" className="rw-title-text">
                                Race Finished!
                            </Typography>
                            <Typography variant="body1" className="rw-para-text">
                                You finished 12th and won $100
                            </Typography>
                            <Typography variant="body1" className="rw-place-text">
                                You took 1st place!
                            </Typography>
                            <Typography variant="body1" className="rw-info-text">“Out of 2,450 players”</Typography>
                        </Box>

                        {/* <Box className="rw-list-text-wrap">
                            <Box className="list-text-box">
                                <Typography component="span" className="label-text">
                                    Wagering Required:
                                </Typography>
                                <Typography component="span" className="detail-text">
                                    $2,000
                                </Typography>
                            </Box>

                            <Box className="list-text-box">
                                <Typography variant="body1" className="rw-info-text">
                                    <InfoIcon />You will see your progress after you start playing.
                                </Typography>
                            </Box>

                            <Box className="list-text-box">
                                <Typography variant="body1" className="rw-info-text">
                                    <InfoIcon />Your funds are locked under bonus conditions.
                                </Typography>
                            </Box>

                            <Box className="list-text-box">
                                <Typography variant="body1" className="rw-info-text">
                                    <InfoIcon />You must complete wagering before withdrawing.
                                </Typography>
                            </Box>
                        </Box> */}

                        {/* <TermsAndConditionsSection termsData={terms} noMargin /> */}
                        <Box className="rw-key-rules-box">
                            <Box className='key-rules-content'>
                                <Box className='keyrules-items-wrap'>
                                    <Typography variant="body1" className="key-rules-items">
                                        <CupsIcons />Prize: <strong> $XXX</strong>
                                    </Typography>

                                    <Typography variant="body1" className="key-rules-items">
                                        <DataBaseIcons />Type: <strong> Cash</strong>
                                    </Typography>
                                </Box>

                                <Box className='total-balance-box'>
                                    <GoldCoinsIcons />
                                    <Typography className='total-bal-title'>
                                        <span className='total-title'>Total Wagered: <strong> $X,XXX</strong></span>
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Box className="btn-box">
                            <CustomButton
                                fullWidth
                                buttonType="primary"
                                onClick={onClose}
                            >Join Next Race
                            </CustomButton>
                        </Box>
                        <Box className="bottom-text-box">
                            <div className="link-text" >Next race is LIVE now</div>
                        </Box>
                    </Box>
                </Box>
            </RaceWinnerModalWrapper>
        </CustomModalDialog>
    );
};

export default RaceWinner;