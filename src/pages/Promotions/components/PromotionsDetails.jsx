/* eslint-disable no-shadow */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-param-reassign */
/* eslint-disable react/prop-types */
import React from 'react';
import HtmlParser from 'react-html-parser';
import { formatDateDMY } from 'utils/dateFormatter';
// import { getItem } from 'utils/helper';
// import { currencyCodeList } from 'constants/currencyCodeList';
import Slider from 'react-slick';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import FavouriteIcon from 'components/molecules/FavouriteIcon/index';
import './promotionsDetails.scss';
import { openInfoToaster } from 'SportsBook/BetBalancer/Helper/toaster';
// import { getItem } from 'helpers/localstorage.helpers';
import { selectedLanguage } from 'utils/constant';
import { availBonus } from 'redux-thunk/thunk/bonus.thunk';
import keyBy from 'lodash/keyBy';
import { isEmpty } from 'lodash';
import { Grid, Typography } from '@mui/material/index';
import { setShowUserSignupPopup } from '../../../redux-saga/redux/signup/index';

const PromotionsDetails = ({
  bonusDetail,
  weekday,
  languageData,
  // claimBonus,
  state,
  t,
  // userDetails,
  selectedLanguageCode,
  // overlayEnabled,
  setOverlayEnabled,
  // popover,
  toggleFavorite,
  settings,
}) => {
  const { allCurrencies } = useSelector((state) => state?.gameSetting);
  const { user } = useSelector((state) => state.user);
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)

  const dispatch = useDispatch();

  const defaultItem = user?.user?.wallets?.find((item) => item.isDefault);

  const indexedData = keyBy(allCurrencies, 'id');

  const registerHandler = () => {
    if (isLoggedIn) {
      if (bonusDetail.bonusType === 'deposit') {
        openInfoToaster({
          message: t('bonusAmountCreditedAfter'),
        });
      }
      dispatch(
        availBonus({
          bonusId: bonusDetail?.id,
          currencyId: defaultItem?.currencyId,
          bonusType: bonusDetail?.bonusType,
        })
      );
    } else dispatch(setShowUserSignupPopup(true));
  };

  function textFromHTML (str) {
    const parser = new DOMParser();
    const htmlDoc = parser.parseFromString(str, 'text/html');
    return htmlDoc.body.innerText;
  }

  let validOnDays = '';

  if (bonusDetail?.validOnDays) {
    [...`${bonusDetail.validOnDays}`]?.map((day, idx) => {
      if (day) {
        validOnDays += `${weekday[idx]}, `;
      }
      return null;
    });
    bonusDetail = {
      ...bonusDetail,
      validOnDays,
    };
  }

  return isEmpty(bonusDetail) ? (
    <section className="promotions-details-section">
      <div className="description-text-box mt-5 d-flex justify-content-center">
        <h6 className="title-text">No data found!</h6>
      </div>
    </section>
  ) : (
    <section className="wrapper-content">
      <section className="promotions-details-banner-section">
        <div className="promotions-details-banner-container">
          <div className="promotions-details-banner-wrap">
            <div className="img-box">
              <img
                src={bonusDetail?.imageUrl}
                alt="bonus-image"
                width="100%"
                height="365px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="promotions-details-section">
        <div className="section-heading-container">
          <h1 className="section-heading text-start">
            {bonusDetail?.promotionTitle?.[selectedLanguage]}
          </h1>
        </div>

        <div className="promotions-details-wrap">
          <div className="valid-till-text-box">
            <Grid item xs={12} sm={9} lg={8}>
              <Grid
                className="tournament-top-right"
                style={{ display: 'flex', gap: '20px' }}
              >
                {bonusDetail?.validFrom && (
                  <Grid className="tournament-date-wrap">
                    <Grid className="tournament-date-card">
                      <Typography suppressHydrationWarning>
                        {t('validFrom')}:{' '}
                        {formatDateDMY(bonusDetail?.validFrom)}
                      </Typography>
                    </Grid>
                  </Grid>
                )}
                {bonusDetail?.validTo && (
                  <Grid className="tournament-date-wrap">
                    <Grid className="tournament-date-card">
                      <Typography suppressHydrationWarning>
                        {t('validTill')}:{formatDateDMY(bonusDetail?.validTo)}
                      </Typography>
                    </Grid>
                  </Grid>
                )}
              </Grid>
            </Grid>
            <p className="text">
              {bonusDetail?.validOnDays ? (
                <span>{t('validOnDays')}: </span>
              ) : (
                ''
              )}

              {bonusDetail?.validOnDays && (
                <>
                  {bonusDetail.validOnDays}
                  <br />
                </>
              )}
            </p>

            {bonusDetail?.bonusType === 'freespins' ? (
              <p className="text">
                <span>
                  {t('freeSpins')} {t('quantity')}:&nbsp;
                </span>
                {bonusDetail?.freespinBonus?.freespinQuantity}
              </p>
            ) : (
              bonusDetail?.bonusCurrencies?.map((curr) => (
                <Grid className="tournament-details-card text-center" container key={curr}>
                  <Grid item sm={3} xs={6} xl={2} className="border-align">
                    {/* <Typography variant="p">Joining Amount</Typography> */}
                    <Typography variant="h4">
                      {indexedData[curr?.currencyId]?.name ?? '-'}
                    </Typography>
                  </Grid>
                  {curr?.joiningAmount ? (
                    <Grid item sm={3} xs={6} xl={2} className="border-align">
                      <Typography variant="p">Joining Amount</Typography>
                      <Typography variant="h4">
                        {curr?.joiningAmount
                          ? indexedData[curr?.currencyId]?.symbol ?? ''
                          : ''}
                        {curr?.joiningAmount.toFixed(2) ?? '-'}
                      </Typography>
                    </Grid>
                  ) : (
                    ''
                  )}
                  {curr?.minDepositAmount ? (
                    <Grid item sm={3} xs={6} xl={2} className="border-align">
                      <Typography variant="p">Min deposit amount</Typography>
                      <Typography variant="h4">
                        {curr?.minDepositAmount
                          ? indexedData[curr?.currencyId]?.symbol ?? ''
                          : ''}
                        {curr?.minDepositAmount.toFixed(2) ?? '-'}
                      </Typography>
                    </Grid>
                  ) : (
                    ''
                  )}
                  {curr?.maxBonusClaimed ? (
                    <Grid item sm={3} xs={6} xl={2} className="border-align">
                      <Typography variant="p">Max bonus claimed</Typography>
                      <Typography variant="h4">
                        {curr?.maxBonusClaimed
                          ? indexedData[curr?.currencyId]?.symbol ?? ''
                          : ''}
                        {curr?.maxBonusClaimed.toFixed(2) ?? '-'}
                      </Typography>
                    </Grid>
                  ) : (
                    ''
                  )}
                  {curr?.zeroOutThreshold ? (
                    <Grid item sm={3} xs={6} xl={2} className="border-align">
                      <Typography variant="p">Zero out threshold</Typography>
                      <Typography variant="h4">
                        {curr?.zeroOutThreshold
                          ? indexedData[curr?.currencyId]?.symbol ?? ''
                          : ''}
                        {curr?.zeroOutThreshold.toFixed(2) ?? '-'}
                      </Typography>
                    </Grid>
                  ) : (
                    ''
                  )}
                </Grid>
              )) || ''
            )}
          </div>

          {/* <div className="description-text-box mt-5"> */}
          <Grid>
            <Typography
              className="table-content"
              variant="p"
              sx={{
                // padding: '0 .4375rem',
                color: 'rgb(255, 232, 26)',

                fontWeight: 500,
                // textDecorationLine: 'line-through',
                textDecorationColor: 'red',
              }}
              style={{ fontSize: '1.4rem' }}
            >
              <b>Description</b>
            </Typography>
            <Typography>
              {bonusDetail?.description?.[selectedLanguage] &&
                HtmlParser(
                  bonusDetail?.description?.[selectedLanguage]?.replaceAll(
                    '&nbsp;',
                    ' '
                  )
                )}
            </Typography>
          </Grid>
          {/* </div> */}

          <div className="btn-box my-4">
            {isLoggedIn ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => registerHandler(bonusDetail)}
                disabled={
                  !(bonusDetail?.validOnDays
                    ? `${bonusDetail.validOnDays}`?.[new Date().getDay()]
                    : true) ||
                  ['joining']?.includes(bonusDetail?.bonusType) ||
                  state ||
                  new Date(bonusDetail?.validFrom) > new Date()
                }
              >
                <a href={() => false}>
                  {textFromHTML(languageData?.promClaimNow)}
                </a>
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => registerHandler(bonusDetail)}
              >
                <a href={() => false}>{t('registerButtonContent')}</a>
              </button>
            )}
          </div>

          <div className="description-text-box mt-5">
            <h6 className="title-text">
              {languageData?.promTermsAndConditions}
            </h6>

            {bonusDetail?.termAndCondition?.[selectedLanguage] &&
              HtmlParser(
                bonusDetail?.termAndCondition?.[selectedLanguage]?.replaceAll(
                  '&nbsp;',
                  ' '
                )
              )}
          </div>
        </div>
      </section>

      <section className="prom-tab-section cms-tab">
        <div className="cms-detail promotion">
          <div className="wrapper cms-page text-white text-wrap promo-container">
            {bonusDetail?.bonusType === 'freespins' && (
              <>
                <div className="bonus-title fs-16">
                  {t('freeSpins')} {t('games')}
                </div>

                <div className="league-listing-section mt-3">
                  <ul className="game-listing promo-games">
                    <Slider {...settings} className="w-100">
                      {bonusDetail?.filteredUniqueGame?.map(
                        (menuItem, index) => (
                          <li key={`game-menu-item-${index}`}>
                            <div className="game-container">
                              <img
                                loading="lazy"
                                src={menuItem?.thumbnailUrl}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = `${process.env.REACT_APP_STATIC_IMAGE}/placeholder.png`;
                                }}
                                className="w-100 game-img"
                                alt="menuItem"
                              />
                              <div className="hover-content">
                                <div className="info-icon">
                                  <p className="d-flex align-items-start justify-content-between league-name mb-0">
                                    <span
                                      onMouseOver={() =>
                                        setOverlayEnabled(true)
                                      }
                                      onMouseLeave={() =>
                                        setOverlayEnabled(false)
                                      }
                                      className="league-info-btn"
                                    >
                                      <img
                                        className="overlay-info"
                                        loading="lazy"
                                        src={`${process.env.REACT_APP_STATIC_IMAGE}/info.svg`}
                                        alt="league-info"
                                      />
                                      {/* {overlayEnabled && <div className='overlay'>{popover(menuItem)}</div>} */}
                                    </span>
                                  </p>
                                </div>
                                <div
                                  className="fav-icon"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    toggleFavorite({
                                      isFavorite: menuItem.isFavorite,
                                      categoryGameId: menuItem.categoryGameId,
                                    });
                                  }}
                                >
                                  <FavouriteIcon
                                    name="favorite"
                                    fill={menuItem.isFavorite ? '#FF0000' : ''}
                                  />
                                </div>
                                <br />
                                <span>
                                  <NavLink
                                    to={`/${selectedLanguageCode?.toLowerCase()}/play/${menuItem?.MasterCasinoGame?.identifier
                                      }`}
                                  >
                                    <img
                                      loading="lazy"
                                      src={`${process.env.REACT_APP_STATIC_IMAGE}/play-btn.png`}
                                      className="play-btn"
                                      alt="play-btn"
                                    />
                                  </NavLink>
                                  {menuItem?.MasterCasinoGame
                                    ?.MasterCasinoProvider?.demo && (
                                      <NavLink
                                        className="demp-play"
                                        to={`/${selectedLanguageCode?.toLowerCase()}/demo/${menuItem?.MasterCasinoGame?.identifier
                                          }`}
                                      >
                                        {t('tryForFree')}
                                      </NavLink>
                                    )}
                                </span>
                              </div>
                            </div>
                          </li>
                        )
                      )}
                    </Slider>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </section>
  );
};

export default PromotionsDetails;
