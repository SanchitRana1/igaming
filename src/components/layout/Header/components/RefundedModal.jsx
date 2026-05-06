import React from 'react';
import { Typography, Box } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { RefundedModalWrapper } from '../style';
import InfoIcon from '../../../../assets/icons/Info';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const RefundedModal = ({ open = false, onClose }) => {
    // const { t } = useTranslation();
    // const [expanded, setExpanded] = useState(false);

    // const handleChange = (panel) => (event, isExpanded) => {
    //     setExpanded(isExpanded ? panel : false);
    // };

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
            customModalDialog="RefundedModalDialog"
        >
            <RefundedModalWrapper>
                <Box className="refunded-modal-wrap">
                    <Box className="refunded-modal-box">
                        <Box className="refunded-modal-banner-wrap">
                            <Box className="banner-box">
                                <img src={`${imgPath}refunded-img.webp`} alt="Icon" />
                            </Box>
                        </Box>
                        <Box className="refunded-modal-content">
                            <Box className="title-text-box">
                                <Typography variant="h6" className="title-text">
                                    Bet Refunded
                                </Typography>
                            </Box>

                            <Typography variant="body1" className="info-text">
                                Your bet could not be placed. The amount has been <br /> refunded. Please try again.
                            </Typography>

                            <Box className="btn-box">
                                <CustomButton
                                    fullWidth
                                    buttonType="primary"
                                >Refunded
                                </CustomButton>
                            </Box>
                            <Box className="list-text-box">
                                <Typography variant="body1" className="info-text">
                                    <InfoIcon />Refund has been initiated and will be credited shortly.
                                </Typography>
                            </Box></Box>
                        {/* <Box className="list-text-wrap">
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
                                    <Typography component="span" className='amount-wrappers'>
                                        <GoldCoinsIcons /> <strong>$2,000</strong>
                                    </Typography>
                                    <Typography component="span" className='d-block'>
                                        Initial deposit + Bonus
                                    </Typography>
                                </Typography>
                            </Box>

                        </Box> */}

                        {/* <Typography className='bonus-balance-para'>
                            Your deposit and bonus are now combined into your Bonus Balance
                        </Typography>

                        <Box className='refunded-modal-accordion'>
                            <CustomAccordion
                                panelId="panel1"
                                expanded={expanded === 'panel1'}
                                onChange={handleChange('panel1')}
                                titleText="Eligibility for free spins"
                                accordionContent="This is simple text content"
                            />

                            <CustomAccordion
                                panelId="panel2"
                                expanded={expanded === 'panel2'}
                                onChange={handleChange('panel2')}
                                titleText={
                                    <>Wagering
                                        <Typography
                                            component="span"
                                            className='chip-label'
                                        >
                                            Required
                                        </Typography>
                                    </>
                                }
                                accordionContent={<div>Custom JSX Content</div>}
                            />
                        </Box> */}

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

                        {/* <Box className="bottom-text-box">
                            <div className="link-text" >
                                {t('termsAndConditions')}
                            </div>
                        </Box> */}
                    </Box>
                </Box>
            </RefundedModalWrapper>
        </CustomModalDialog >
    );
};

export default RefundedModal;