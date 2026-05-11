import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Typography, Box } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { VipLevelUPModalWrapper } from '../style';
import RankingProgressCardWrapper from '../../../Common_UI/RankingProgressCard/style';
import CustomSkeleton from '../../../Common_UI/CustomSkeleton';
import CustomLinearProgress from '../../../Common_UI/CustomLinearProgress';
import { getUpdateNotificationStart } from '../../../../redux-saga/notifications/notifications.redux';

const imgPath = '/assets/images/stock-images/';
const VipLevelUPModal = ({ open = false, setOpen, data }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const vipUserLoading = false;
    const vipUser = data?.payload;

    const minWagerAmount = (Number(vipUser?.nextVipTier?.minWagerAmount) || 0).toFixed(2);
    const totalWagerAmount = (Number(vipUser?.totalWagerAmount) || 0).toFixed(2);
    const formattedProgress = Number(vipUser?.progress || 0) > 100 ? '100.00' : Number(vipUser?.progress || 0).toFixed(2);
    
    const handlePlayNowClick = () => {
        dispatch(
          getUpdateNotificationStart({
                notificationId: data?.id,
                isRead: true,
          })
        );
        navigate('/casino');
        setOpen(false);
    }

    const handleViewVipClick = () => {
        dispatch(
          getUpdateNotificationStart({
                notificationId: data?.id,
                isRead: true,
          })
        );
        navigate('/vip');
        setOpen(false);
    }

    const onHandleClose = () => {
        dispatch(
          getUpdateNotificationStart({
                notificationId: data?.id,
                isRead: true,
          })
        );
        setOpen(false)
    }

    console.log(data)

    return (
        <CustomModalDialog
            open={open}
            onClose={onHandleClose}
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
                                    <Typography className='vip-reward-title'> You just received a Tier Up Bonus of <span className='rewarding-text'> ${vipUser?.amount || "0.00" } </span></Typography>
                                    <img src={vipUser?.currentVipTier?.Vip?.imageUrl} alt="Reward" />
                                    <Typography variant='h5' className='vip-reward-status-title'>{ vipUser?.currentVipTier?.name }</Typography>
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
                                                    { totalWagerAmount }

                                                    {' / '}

                                                    <Typography component="span">
                                                       { minWagerAmount }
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
                                                        src={vipUser?.currentVipTier?.Vip?.imageUrl}
                                                        alt="Current VIP Tier"
                                                    />

                                                    {vipUser?.currentVipTier?.name}
                                                </Typography>

                                                <Typography component="span" className="ranking-text">
                                                    <img
                                                        src={vipUser?.nextVipTier?.Vip?.imageUrl}
                                                        alt="Next VIP Tier"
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
                                    onClick={handlePlayNowClick}
                                >Keep Playing
                                </CustomButton>

                                <CustomButton
                                    fullWidth
                                    buttonType="secondary"
                                    onClick={handleViewVipClick}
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