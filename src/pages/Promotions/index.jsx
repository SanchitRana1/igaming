/* eslint-disable no-unsafe-optional-chaining */
import React from 'react';
// import { Grid } from '@mui/material';
// import NotFoundComponent from 'components/layout/404/index';
import Loader from 'components/ui-kit/Loader/index';
import HtmlParser from 'react-html-parser';
import { useTranslation } from 'react-i18next';
// import { anchorTagFilter } from "utils/htmlTagFilter";
import { ROUTE_PATHS } from 'constants/index';
import './promotions.scss';
import '../Loyalty/loyaltybonus.scss';
import { useDispatch, useSelector } from 'react-redux';
import usePromotions from './hooks/usePromotions';
import banner from '../../assets/images/Promotion-Banner.png';
import { setShowUserSignupPopup } from '../../redux-saga/redux/signup/index';

const Promotions = () => {
	const {
		allBonus,
		loading,
		language,
		limit,
		languageData,
		// bannerUrl,
		selectedLanguageCode,
		navigate,
		setLimit,
	} = usePromotions();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { settingData } = useSelector((state) => state.general);
	const { isLoggedIn} = useSelector((state) => state?.sportbook?.authentication)

	const registerHandler = () =>
		isLoggedIn
			? navigate(ROUTE_PATHS.CASINO)
			: dispatch(setShowUserSignupPopup(true));

	// const { href, value, isUsed } = anchorTagFilter(languageData?.promClaimNow);
	return (
		<section
			className="wrapper-content view-all-bonuses"
			id={loading ? 'height-70vh' : ''}
		>
			{loading ? (
				<Loader top="40vh" />
			) : (
				<>
					<section className="loyalty-banner-section">
						<div
							className="loyalty-banner-container"
							style={{
								backgroundImage: `url(${
									settingData?.banner
										? settingData?.banner?.promotionsBanner
										: `${banner}`
								} )`,
							}}
						>
							<div className="loyalty-banner-wrap">
								<div className="row justify-content-center">
									<div className="col-md-7">
										<div className="text-box">
											<h2 className="text-1">
												{/* {t("loyaltyBannerHeading")} */}
											</h2>
											{/* <h1 className="text-2">{t("loyaltyBannerDesc")}</h1> */}
											<h1 className="text-2">
												{languageData?.promBannerDesc &&
													HtmlParser(languageData?.promBannerDesc)}
											</h1>
											{!isLoggedIn && (
												<button
													className="btn btn-primary custom-btn "
													type="button"
													onClick={registerHandler}
												>
													{`${t('registerButtonContent')}`}
												</button>
											)}
										</div>
									</div>
									{/* <div className="col-md-5 col-8">
										<div className="text-box">
										</div>
									</div> */}
								</div>
							</div>
						</div>
					</section>
					{/* {FIXME: Temp Fix DEMO} */}

					{/* <section className="wrapper banner">
                <div className="banner-text">
                  <div className="banner-description">
                    {languageData?.promBannerDesc &&
                        HtmlParser(languageData?.promBannerDesc)}{" "}
                  </div>

                  <div className="banner-join-button">
                    {isUsed ? (
                      <a
                        href={() => false}
                        onClick={() => navigate(href)}
                        className="btn btn-primary text-capitalize"
                      >
                        {value}
                      </a>
                    ) : (
                      <a
                        href={() => false}
                        className="btn btn-primary text-capitalize"
                        onClick={() =>
                          navigate(
                            `/${selectedLanguageCode?.toLowerCase()}/account/deposit`
                          )
                        }
                      >
                        {HtmlParser(languageData?.promClaimNow)}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section> */}

					<section className="promotions-card-section">
						<div className="promotions-card-box">
							<div className="row g-3">
								{allBonus?.map((item) => (
									<div className="col-lg-4 col-md-6 col-sm-6" key={item}>
										<div className="card">
											<div className="img-box">
												<img
													src={item.imageUrl}
													className="img-fluid d-block mx-auto"
													alt="Prromotion Img"
												/>
											</div>
											<div className="card-body">
												<h6 className="title-text">
													{item?.promotionTitle?.[selectedLanguageCode] ||
														item?.promotionTitle?.EN}
												</h6>
												<p className="pera-text">
													{(item?.description?.[selectedLanguageCode] ||
														item?.description?.EN) &&
														HtmlParser(
															(
																item?.description?.[selectedLanguageCode] ||
																item?.description?.EN
															)
																.replaceAll('&nbsp;', ' ')
																.replaceAll('<p><br></p>', '')
														)}
												</p>
												<button
													type="button"
													className="btn btn-primary mt-auto"
													onClick={() => {
														navigate(
															`/${language?.toLowerCase()}/promotion/${
																item.id
															}/${item.bonusType}`
														);
														window?.scrollTo(0, 0);
													}}
												>
													{languageData?.promReadMore}
												</button>
											</div>

											{/* <CardContent>
                          <Typography
                            variant="subtitle2"
                            className="mb-2 d-flex justify-content-start text-capitalize"
                          >
                            <Tooltip
                              title={t(capitalize(item.bonusType)?.toUpperCase())}
                              placement="top"
                            >
                              <div
                                style={{ maxWidth: "100%", cursor: "pointer" }}
                                className="d-inline-block"
                              >
                                <img
                                  src={`${process.env.REACT_APP_STATIC_IMAGE}/Vector.png`}
                                  className="mr-1"
                                  alt=""
                                />{" "}
                                {t(capitalize(item.bonusType)?.toUpperCase())}
                              </div>
                            </Tooltip>
                          </Typography>

                          <Typography
                            variant="body2"
                            className="text-white mb-2"
                            style={{ lineHeight: "26px" }}
                          >
                            <Tooltip
                              title={
                                <span
                                  style={{
                                    maxWidth: "100%",
                                    cursor: "pointer",
                                  }}
                                  className="d-inline-block"
                                >
                                  {(
                                    item?.promotionTitle?.[
                                      selectedLanguageCode
                                    ] || item?.promotionTitle?.EN
                                  )?.toLowerCase()}
                                </span>
                              }
                              placement="top"
                            >
                              <span
                                style={{ maxWidth: "100%", cursor: "pointer" }}
                                className="d-inline-block"
                              >
                                {(
                                  item?.promotionTitle?.[selectedLanguageCode] ||
                                  item?.promotionTitle?.EN
                                )?.toLowerCase()}
                              </span>
                            </Tooltip>
                          </Typography>

                          <p className="subtext">
                            <span className="text-truncate promo-description">
                              {(item?.description?.[selectedLanguageCode] ||
                                item?.description?.EN) &&
                                HtmlParser(
                                  (
                                    item?.description?.[selectedLanguageCode] ||
                                    item?.description?.EN
                                  )
                                    .replaceAll("&nbsp;", " ")
                                    .replaceAll("<p><br></p>", "")
                                )}
                            </span>
                          </p>
                          <button
                            className="btn btn-primary-promotion"
                            onClick={() => {
                              navigate(
                                `${language}/promotion/${
                                  item?.bonusId
                                }`
                              );;
                              window?.scrollTo(0, 0);
                            }}
                          >
                            {languageData?.promReadMore}
                          </button>
                        </CardContent> */}
										</div>
									</div>
								))}
								{/* {allBonus?.count === 0 && (
									<Grid item>
										<NotFoundComponent errorMessage={t('noPromotions')} />
									</Grid>
								)} */}
							</div>
						</div>

						<div className="wrapper">
							{allBonus?.count > limit && (
								<button
									type="button"
									className="view-more"
									onClick={() => setLimit((prev) => prev * 2)}
								>
									{t('view')} {t('more')}
								</button>
							)}
						</div>
					</section>
				</>
			)}
		</section>
	);
};

export default Promotions;
