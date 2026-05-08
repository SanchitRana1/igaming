import React from 'react';
import { Typography, Box } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { VipLevelUPModalWrapper } from '../style';
import RankingProgressCardWrapper from '../../../Common_UI/RankingProgressCard/style';
import CustomSkeleton from '../../../Common_UI/CustomSkeleton';
import CustomLinearProgress from '../../../Common_UI/CustomLinearProgress';

const imgPath = '/assets/images/stock-images/';
const VipLevelUPModal = ({ open = false, onClose }) => {
    const vipUserLoading = false;

    const vipUser = {
        userName: "Akhilesh",
        progress: 72.5,
        totalWagerAmount: 7250,

        currentVipTier: {
            name: "Gold III",
            Vip: {
                imageUrl: "/assets/images/gold-rank.png",
            },
        },

        nextVipTier: {
            name: "Platinum I",
            minWagerAmount: 10000,
            Vip: {
                imageUrl: "/assets/images/platinum-rank.png",
            },
        },
    };
    const formattedProgress =
        Number(vipUser?.progress) > 100
            ? '100.00'
            : Number(vipUser?.progress).toFixed(2);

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
            customModalDialog="VipLevelUPModalDialog"
        >
            <VipLevelUPModalWrapper>
                <Box className="vip-levelup-modal-wrap">
                    <Box className="vip-levelup-modal-box">

                        <Box className="vip-levelup-modal-content">
                            <Box className="title-text-box">
                                <Typography variant="h6" className="title-text">
                                    Level Up!
                                </Typography>
                            </Box>
                            <Typography variant="body1" className="info-text">You’ve reached a new VIP Tier
                            </Typography>

                            <Box className="vip-levelup-modal-banner-wrap">
                                <Box
                                    className="vip-levelup-banner-box"
                                    sx={{ backgroundImage: `url(${imgPath}vip-levelup-bg.webp)` }}
                                >
                                    <Typography className='vip-reward-title'>Your journey just got more <span className='rewarding-text'> rewarding</span></Typography>
                                    <img src={`${imgPath}rewarding-ims.webp`} alt="Reward" />
                                    <Typography variant='h5' className='vip-reward-status-title'>Gold III</Typography>
                                </Box>
                            </Box>
                            <RankingProgressCardWrapper className="ranking-progress-card-wrapper">
                                {vipUserLoading ? (
                                    <>
                                        <Box className="welcome-text-box">
                                            <CustomSkeleton variant="text" height="3rem" width="10rem" />
                                        </Box>

                                        <Box className="ranking-progress-card">
                                            <Box className="header-box">
                                                <CustomSkeleton variant="text" height="1.33rem" width="10rem" />
                                            </Box>

                                            <CustomSkeleton variant="text" height="3rem" />
                                            <CustomSkeleton height="3rem" />
                                        </Box>
                                    </>
                                ) : (
                                    <Box className="ranking-progress-card">
                                        <Box className="body-box">
                                            <Box className="progress-text-box">
                                                <Typography component="span" className="wagered-text">
                                                    $3,250

                                                    {' / '}

                                                    <Typography component="span">
                                                        $5,000
                                                    </Typography>

                                                    <Typography component="div" className="chip-text">
                                                        wagered
                                                    </Typography>
                                                </Typography>

                                                <Typography component="span" className="progress-text">
                                                    {formattedProgress}%
                                                </Typography>
                                            </Box>

                                            <CustomLinearProgress value={formattedProgress} />

                                            <Box className="ranking-text-box">
                                                <Typography component="span" className="text">
                                                    <img
                                                        src={`${imgPath}gold-start.webp`}
                                                        alt="Gold"
                                                    />

                                                    {vipUser?.currentVipTier?.name}
                                                </Typography>

                                                <Typography component="span" className="ranking-text">
                                                    <img
                                                        src={`${imgPath}Platinum-star.webp`}
                                                        alt="Platinum"
                                                    />

                                                    {vipUser?.nextVipTier?.name}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                )}
                            </RankingProgressCardWrapper>

                            <Box className="vip-levelup-btn-box">
                                <CustomButton
                                    fullWidth
                                    buttonType="primary"
                                >Keep Playing
                                </CustomButton>

                                <CustomButton
                                    fullWidth
                                    buttonType="secondary"
                                >View VIP Rewards
                                </CustomButton>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </VipLevelUPModalWrapper>
        </CustomModalDialog >
    );
};

export default VipLevelUPModal;