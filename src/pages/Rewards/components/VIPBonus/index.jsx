import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomSectionHeading from '../../../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import CustomLinearProgress from '../../../../components/Common_UI/CustomLinearProgress';
import GiftBoxIcon from '../../../../assets/icons/Gift-Box';
// import LockIcon from '../../../../assets/icons/Lock';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import VIPBonusWrapper from './style';
import { formatCurrencyWithComma } from '../../../../helpers/helper';

const VIPBonus = ({
  vipUser,
  // vipUserLoading
}) => {
  const { t } = useTranslation();
  // const bgImgSrc = '/assets/images/stock-images/promotion-bg-icon.webp';
  const imgPath = '/assets/images/stock-images';
  const vipUserWagerProgress =
    vipUser && vipUser?.nextVipTier?.minWagerAmount != null && vipUser?.totalWagerAmount != null
      ? Number(vipUser.nextVipTier.minWagerAmount - vipUser.totalWagerAmount).toFixed(2)
      : 0;
  // const currentMinWager = vipUser ? vipUser?.currentVipTier?.minWagerAmount : 500000000.0;
  const nextMinWager = vipUser ? vipUser?.nextVipTier?.minWagerAmount : 1000000000.0;

  const vipBonusType = [
    {
      titleText: t('weeklyCashback'),
      // paraText: 'Get rewarded every week with a percentage of your losses back!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: t('monthlyCashback'),
      // paraText: 'Enjoy a monthly bonus with cashback on all your gameplay!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: t('sportsWeeklyCashback'),
      // paraText: 'Score weekly cashback on all your sports bets—win or lose!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: t('rechargeBoost'),
      // paraText: 'Top up and get an instant bonus to boost your balance!',
      // image: `${imgPath}/level-chairman.svg`,
    },
    {
      titleText: t('exclusiveRewards'),
      // paraText: 'Spice up your Tuesdays with tasty bonuses and special offers!',
      // image: `${imgPath}/level-chairman.svg`,
    },
  ];

  return (
    <VIPBonusWrapper className="vip-bonus-wrapper">
      <Box className="vip-bonus-section">
        <Box className="vip-bonus-wrap">
          <Box className="vip-bonus-box">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText={t('vipLevelUpBonus')} />

            <Box className="vip-bonus-grid">
              <Box className="vip-bonus-card">
                {/* {!vipUserLoading ? (
                  <Box width={100}>
                  <CircularProgress />
                  </Box>
                ) : ( */}
                <Box className="vip-bonus-card-body">
                  <Box className="img-box">
                    {/* <img src={bgImgSrc} alt="Icon" /> */}
                    <img
                      src={vipUser?.currentVipTier?.Vip?.imageUrl || `${imgPath}/rank-betski-warrior.webp`}
                      alt={vipUser?.currentVipTier?.name || t('vipRankDefault')}
                    />
                  </Box>

                  <Box className="vip-progress-wrap">
                    <Typography variant="h6" className="vip-progress-title-text">
                      {/* VIP 0 */}
                      {vipUser?.currentVipTier?.name || t('vipDefaultLevel')}
                    </Typography>

                    <Box className="vip-progress-box">
                      <Typography variant="label" className="vip-progress-text">
                        <Typography component="span">
                          {`${formatCurrencyWithComma(Number(vipUser?.totalWagerAmount).toFixed(2))}`}{' '}
                        </Typography>
                        <Typography component="span">{`${formatCurrencyWithComma(nextMinWager)}`}</Typography>
                      </Typography>
                      {vipUser?.currentVipTier?.name === 'Betski Royal' ? (
                        <CustomLinearProgress value={100} />
                      ) : (
                        <CustomLinearProgress value={vipUser ? vipUser?.progress : 98} />
                      )}

                      <Typography variant="label" className="vip-progress-text">
                        <Typography component="span">
                          {vipUser?.currentVipTier?.name === 'Betski Royal'
                            ? 'Betski Royal'
                            : `${formatCurrencyWithComma(vipUserWagerProgress || '1000.00')} ${t('until')} ${vipUser?.nextVipTier?.name || t('betskiRoyal')}`}
                          <img
                            src={vipUser?.nextVipTier?.Vip?.imageUrl || `${imgPath}/rank-betski-royal.webp`}
                            alt={t('nextVipTier')}
                          />
                        </Typography>
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                {/* )} */}

                {/* <Typography variant="label" className="btn-label-text">
                  <Typography component="span">Total VIP Level-Up Bonus Claimed:</Typography>
                  <Typography component="span">$0.00</Typography>
                </Typography> */}

                {/* <CustomButton buttonType="secondary" fullWidth startIcon={<LockIcon />}>
                  Available at VIP 22
                </CustomButton> */}
              </Box>

              <Box className="vip-bonus-details-card">
                <Box className="vip-bonus-details-card-body">
                  <Box className="text-box">
                    <Typography className="heading-text">{t('vipRealLifeRewards')}</Typography>

                    <Box className="vip-bonus-grid">
                      {vipBonusType.map(({ titleText, paraText, image }) => (
                        <Box key={titleText} className="vip-bonus-details-card-box">
                          {image && (
                            <Box className="img-box">
                              <img src={`${image}`} alt={titleText} />
                            </Box>
                          )}
                          {(titleText || paraText) && (
                            <Box className="text-box">
                              {titleText && (
                                <Typography variant="h6" className="title-text">
                                  <CircleCheckIcon />
                                  {titleText}
                                </Typography>
                              )}
                              {paraText && (
                                <Typography variant="body1" className="para-text">
                                  {paraText}
                                </Typography>
                              )}
                            </Box>
                          )}
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <Box className="img-box">
                    <img src={`${imgPath}/vip-real-life-rewards-img.webp`} alt={t('vipRealLifeRewards')} />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </VIPBonusWrapper>
  );
};

export default VIPBonus;
