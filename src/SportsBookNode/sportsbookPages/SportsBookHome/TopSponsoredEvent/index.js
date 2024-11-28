import React, { useEffect, useRef, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";
import { t } from "i18next";
import Slider from "react-slick";
import {
  Button,
  CircularProgress,
  Grid,
  Skeleton,
  TextField,
  Typography
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";

import useStyle from "../SportsBookHome.styles";
import {
  clearSponserBetOnMatchEnd,
  getTopSponsoredEventStart,
  resetSponseredMatches
} from "../../../../redux-saga/redux/topSponsoredEvent/index";
import {
  addSponsoredBets,
  updateSponsoredStake
} from "../../../../redux-saga/redux/betslipSponsord/index";
import {
  compareInString,
  getBetData,
  getName,
  getProviderTeamId,
  getTeamImage,
  getTeamId,
  getTeamName
, processImageURL } from "../../../utils/common/functions";
import SponsoredOutcome from "./SponsoredOutcome";
import { placebetStart } from "../../../../redux-saga/redux/betslip/index";
import { updateSelectedSport } from "../../../../redux-saga/redux/filters/index";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";
import {
  COMPETITOR1,
  COMPETITOR2,
  activeDefaultImage
} from "../../../utils/common/constants";
import TeamImg from "../../../components/TeamImg";
import MatchTime from "../../../components/MatchTime";
import StaticSlide from "./staticSlide";
import { PREVENT_SYMBOLS } from "../../../../utils/constant";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const rightArrow = "/images/arrow-right.svg";
const SampleNextArrow = ({
  onClick,
  slideCount,
  page,
  totalPage,
  currentSlide,
  setPage,
  sportId
}) => {
  const classes = useStyle();
  const dispatch = useDispatch();
  if (currentSlide + 1 === slideCount && parseInt(page) < parseInt(totalPage)) {
    setPage((prev) => prev + 1);
    const parsedSportId = parseInt(sportId);
    dispatch(
      getTopSponsoredEventStart({
        sportId: parsedSportId || null,
        page: page + 1,
        limit: 9
      })
    );
  }
  return (
    <div className={`${classes.arrowbutton} ${classes.rightArrow}`}>
      <Button onClick={onClick} className={classes.frvbtnstyle}>
        <img src={rightArrow} alt="" />
      </Button>
    </div>
  );
}

const SamplePrevArrow = (props) => {
  const classes = useStyle();
  const { onClick } = props;
  return (
    <div className={`${classes.arrowbutton} ${classes.leftArrow}`}>
      <Button onClick={onClick} className={classes.prvbtnstyle}>
        <img
          src="/images/arrow-right.svg"
          alt=""
          style={{ transform: "rotate(180deg)" }}
        />
      </Button>
    </div>
  );
}

const TopSponsoredEvent = () => {
  const [currentSponserIndex, setCurrentSponserIndex] = useState(0);
  const classes = useStyle();
  const dispatch = useDispatch();
  const params = useParams();
  const [page, setPage] = useState(1);
	const { isLoggedIn} = useSelector((state) => state?.sportbook?.authentication)
  const { sponsoredEvents, loading, clearSponserBets } = useSelector(
    (state) => state.sportbook.topSponsoredEvent
  );

  const betLimit = useSelector((state) => state.sportbook.betslip.betlimit);
  const isFastBet = true;
  //   const { walletAmount } = useSelector((state) => state.myProfile);
  const { language } = useSelector((state) => state.sportbook.languages);
  const { betsDetails } = useSelector(
    (state) => state.sportbook.betslipSponsored
  );
  const sponsorPlaceBetLoading = useSelector(
    (state) => state.sportbook.betslip.sponsoredLoading
  );
  const { stake } = useSelector((state) => state.sportbook.betslipSponsored);

  const navigate = useNavigate();
  const sportImgRef = useRef();
  const isOutcomeValid = (outcome, betStatus) => (
      outcome?.type &&
      outcome?.odd &&
      !compareInString(outcome?.type, "-1") &&
      outcome.active &&
      compareInString(betStatus, "1")
    );

  const handleBet = (eventDetails, outcomeDetails, homeTeamId, awayTeamId) => {
    const betData = {
      providerOutcomeId: outcomeDetails?.providerOutcomeId,
      specialBetValue: outcomeDetails?.specialBetValue,
      variant: outcomeDetails?.variant,
      market: eventDetails?.matchMarkets?.[0],
      match: eventDetails,
      homeTeamId,
      awayTeamId,
      feedProvider: eventDetails.feedProvider
    };

    dispatch(addSponsoredBets(getBetData(betData)));
  };

  const handleBetAmount = (value) => {
    dispatch(
      updateSponsoredStake(parseFloat(value || 0) + parseFloat(stake || 0))
    );
  };

  const betAmountArr = [10, 100, 1000, 10000];

  const oneOrTwo = [4.2, 2.7, 4.2];
  const winner = [5.8, 5.8];
  const sportId = params?.sportId;

  const isStakeValid = (floatStake) => {
    if (floatStake <= 0) {
      toast.error(t("SB_RIGHT_SIDEBAR.SINGLEBET_LIMIT_ERROR"));
      return;
    }
    return true;
  };
  useEffect(() => {
    if (clearSponserBets) {
      dispatch(clearSponserBets());
      dispatch(clearSponserBetOnMatchEnd(false));
    }
  }, [clearSponserBets, dispatch]);

  useEffect(() => {
    if (sportId === "home" && page === 1) {
      dispatch(
        getTopSponsoredEventStart({
          sportId: null,
          page: 1,
          limit: 9
        })
      );
    } else {
      dispatch(resetSponseredMatches());
    }
  }, [dispatch, sportId]);

  const handleBetAmountFieldKeyDown = (e) => {
    if (PREVENT_SYMBOLS.includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <Grid item xs={12} lg={12} className={loading ? classes.liverMatchSkeltonCardWrap : classes.liverMatchCardWrap}>
      <Grid className={loading ? classes.liverMatchCardSkeleton : classes.liverMatchCard}>
        {!loading && (
          <Grid className={classes.liverMatchHeading}>
            <img src="/images/sportsbook/events-icon.svg" alt="Trophy Icon" />
            <Typography> {t("SB_HOME.TOPEVENT")}</Typography>
          </Grid>
        )}
        {/* {loading && <Skeleton variant="rectangular" height={650} />} */}
        {!loading && (
          <Slider
            speed={10}
            showThumbs={false}
            infinite={false}
            draggable
            slidesToShow={1}
            lazyLoad
            slidesToScroll={1}
            className={classes.liverMatchSlider}
            nextArrow={
              <SampleNextArrow
                totalPage={sponsoredEvents.totalPage}
                page={page}
                sportId={sportId}
                setPage={setPage}
              />
            }
            prevArrow={<SamplePrevArrow />}
            afterChange={(current) => {
              setCurrentSponserIndex(current);
            }}
          >
            {sponsoredEvents?.matchList?.length ? (
              sponsoredEvents?.matchList?.map((eventsData, index) => {
                const resultFT =
                  eventsData?.matchScoreResult?.filter(
                    (res) => getName(res.type, "en") === "FT"
                  ) || [];
                const homeScore = resultFT?.[0]?.score?.split(":")[0] || "";
                const awayScore = resultFT?.[0]?.score?.split(":")[1] || "";
                const outcomesData = eventsData?.matchMarkets?.[0]?.outcomes;

                const customOrder = [
                  COMPETITOR1,
                  "1",
                  "draw",
                  "x",
                  COMPETITOR2,
                  "2"
                ];

                const updatedOutcomeData = [...outcomesData].sort((a, b) => {
                  const aIndex = customOrder.indexOf(a.type);
                  const bIndex = customOrder.indexOf(b.type);

                  return aIndex - bIndex;
                });

                const outComeSliceData = updatedOutcomeData[0]?.specialBetValue
                  ? updatedOutcomeData.slice(0, 2)
                  : updatedOutcomeData.slice(0, 3);
                const xs = outComeSliceData?.length === 2 ? winner : oneOrTwo;
                const homeTeamName = getTeamName(
                  eventsData?.teams,
                  "home",
                  language
                );
                const awayTeamName = getTeamName(
                  eventsData?.teams,
                  "away",
                  language
                );
                const homeTeamId = getTeamId(eventsData?.teams, "home");
                const awayTeamId = getTeamId(eventsData?.teams, "away");

                return (
                  <div key={index} className={classes.sliderCardContainer}>
                    <Grid
                      className={`${eventsData?.isLive ? classes.livematchName : classes.prelivematchName}`}
                    >
                      <Typography variant="span">
                        <img
                          src={processImageURL(
                            eventsData?.sport?.activeImageUrl
                          ) || activeDefaultImage}
                          alt="Sports Icon"
                          className={classes.sportImages}
                          onError={() => {
                            sportImgRef.current.src = activeDefaultImage;
                          }}
                          ref={sportImgRef}
                        />
                        <p>
                          {getName(eventsData?.country?.countryName, language)}
                        </p>
                        <ArrowRightIcon />
                        <p>
                          {getName(
                            eventsData?.tournament?.tournamentName,
                            language
                          )}
                        </p>
                      </Typography>
                      {!eventsData?.isLive && (
                        <Grid className={classes.livematchDateTime}>
                          <Typography>
                            {dayjs(eventsData?.matchDate).format(
                              "DD/MM/YYYY , HH:mm"
                            )}
                          </Typography>
                        </Grid>
                      )}
                    </Grid>

                    {eventsData?.isLive && (
                      <Grid className={classes.matchLiveStatus}>
                        <MatchTime
                          matchCurrentTime={eventsData?.matchTime}
                          status={eventsData?.status}
                        />
                        <img
                          src="/images/sportsbook/live-yellow-icon.svg"
                          alt="Live"
                        />
                      </Grid>
                    )}
                    {eventsData?.isLive && (
                      <Grid
                        container
                        paddingX="1.5rem"
                        justifyContent="space-between"
                        marginX="0.5rem"
                        columnGap="0.5rem"
                      >
                        <Grid item container justifyContent="space-between">
                          <Grid className={classes.scoreNameWrap}>
                            <TeamImg
                              id={getProviderTeamId(eventsData?.teams, "home")}
                              imageUrl={getTeamImage(eventsData?.teams, "home")}
                            />
                            <Typography maxWidth="200px" noWrap>
                              {getTeamName(eventsData?.teams, "home", language)}
                            </Typography>
                          </Grid>
                          <Grid className={classes.liveScore}>
                            <Typography className={classes.finalScore}>
                              {homeScore || ""}
                            </Typography>
                          </Grid>
                        </Grid>
                        <Grid item container justifyContent="space-between">
                          <Grid className={classes.scoreNameWrap}>
                            <TeamImg
                              id={getProviderTeamId(eventsData?.teams, "away")}
                              imageUrl={getTeamImage(eventsData?.teams, "away")}
                            />
                            <Typography maxWidth="200px" noWrap>
                              {getTeamName(eventsData?.teams, "away", language)}
                            </Typography>
                          </Grid>
                          <Grid className={classes.liveScore}>
                            <Typography className={classes.finalScore}>
                              {awayScore || ""}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Grid>
                    )}

                    <Grid container className={classes.livematchCustomCardWrap}>
                      {outComeSliceData.map((outcome, index) => (
                          <SponsoredOutcome
                            key={`${`${outcome?.providerOutcomeId 
                              }${ 
                              outcome?.specialBetValue 
                              }${ 
                              outcome?.variant 
                              }${ 
                              outcome?.feedProvider}`
                              }${index}`}
                            outcome={outcome}
                            eventsData={eventsData}
                            xs={xs}
                            index={index}
                            handleBet={handleBet}
                            isOutcomeValid={isOutcomeValid}
                            homeTeamName={homeTeamName}
                            awayTeamName={awayTeamName}
                            market={eventsData?.matchMarkets?.[0]}
                            homeTeamId={homeTeamId}
                            awayTeamId={awayTeamId}
                            teamHomeImage={getTeamImage(eventsData?.teams, "home")}
                            teamAwayImage={getTeamImage(eventsData?.teams, "away")}
                          />
                        ))}
                    </Grid>
                  </div>
                );
              })
            ) : (
              <StaticSlide loading={loading} />

            )}

            {page < sponsoredEvents.totalPage && !loading && (
              <Skeleton variant="rectangular" height={600} />
            )}
          </Slider>
        )}
        {!!sponsoredEvents?.matchList?.length && !loading && (
          <Grid className={classes.stakePlaceBetBtn}>
            <Grid className={classes.livematchCtaWrap}>
              <Grid className={classes.livematchInput}>
                <TextField
                  id="outlined-basic"
                  type="number"
                  label=""
                  onKeyDown={handleBetAmountFieldKeyDown}
                  tabIndex="0"
                  variant="outlined"
                  value={stake}
                  onChange={(event) => {
                    dispatch(
                      updateSponsoredStake(
                        event.target.value < 0 || event.target.value == null
                          ? 0
                          : event.target.value
                      )
                    );
                  }}
                />
              </Grid>
              <Grid className={classes.betAmountButton}>
                {Array(4)
                  .fill(null)
                  .map((_, index) => (
                      <Button
                        key={index}
                        variant="contained"
                        className={
                          betsDetails?.length && betAmountArr[index] == stake
                            ? classes.btnPrimaryActive
                            : classes.btnPrimary
                        }
                        onClick={() => handleBetAmount(betAmountArr[index])}
                      >
                        {betAmountArr[index]}
                      </Button>
                    ))}
              </Grid>
            </Grid>
            <Grid
              className={
                betsDetails?.length
                  ? classes.activePlaceBetBtn
                  : classes.placeBetBtn
              }
            >
              <Button
                variant="contained"
                className={classes.btnPrimary}
                disabled={!betsDetails?.length}
                onClick={() => {
                  const floatStake = parseFloat(stake) || 0;
                  const passibleWin =
                    parseFloat(betsDetails?.[0]?.odds || 0) *
                    parseFloat(floatStake);
                  if (!isLoggedIn) {
                    toast.error(t("SB_RIGHT_SIDEBAR.PLEASE LOGIN TO BET"));
                    return;
                  }
                  if (!isStakeValid(parseFloat(stake))) {
                    return;
                  }
                  if (
                    parseFloat(floatStake) > parseFloat(betLimit.maxBetAmount)
                  ) {
                    toast.error(
                      t("SB_RIGHT_SIDEBAR.MAXIMUM_BET_AMOUNT_LIMIT_EXCEED") +
                      betLimit.maxBetAmount
                    );
                    return;
                  }

                  if (
                    parseFloat(floatStake) < parseFloat(betLimit?.minBetAmount)
                  ) {
                    toast.error(
                      `${t("SB_RIGHT_SIDEBAR.MIN_BET_AMOUNT_SHOULD_BE") 
                      } ${ 
                      betLimit?.minBetAmount}`
                    );
                    return;
                  }
                  if (
                    parseFloat(passibleWin) > parseFloat(betLimit.maxWinAmount)
                  ) {
                    toast.error(
                      t("SB_RIGHT_SIDEBAR.MAXIMUM_WIN_AMOUNT_LIMIT_EXCEED") +
                      betLimit?.maxWinAmount
                    );
                    return;
                  }

                  const updatedBets = betsDetails.map((bet) => ({
                      ...bet,
                      outcomeType: bet?.outcomeType?.type
                    }));
                  dispatch(
                    placebetStart({
                      betType: betsDetails?.length === 1 ? "1" : "2",
                      bets: updatedBets,
                      stake: parseFloat(stake),
                      isFastBet,
                      sponsoredBet: true
                    })
                  );
                }}
              >
                {sponsorPlaceBetLoading ? (
                  <CircularProgress size={20} />
                ) : (
                  t("SB_RIGHT_SIDEBAR.PLACEBET")
                )}
              </Button>
            </Grid>
          </Grid>
        )}
        {!!sponsoredEvents?.matchList?.length && !loading && (
          <Grid className={classes.betCta}>
            <Button
              variant="container"
              className={classes.placeBetBtn}
              onClick={() => {
                dispatch(
                  updateSelectedSport({
                    selectedSportId:
                      sponsoredEvents?.matchList?.[currentSponserIndex]?.sportId
                  })
                );
                navigate(
                  `${SPORTBOOK_ROUTES.EXTRAMARKET 
                  }?matchId=${ 
                  sponsoredEvents?.matchList?.[currentSponserIndex]?.matchId 
                  }&sportId=${ 
                  sponsoredEvents?.matchList?.[currentSponserIndex]?.sportId 
                  }&isLive=${ 
                  sponsoredEvents?.matchList?.[currentSponserIndex]?.isLive 
                  }&providerMatchId=${ 
                  sponsoredEvents?.matchList?.[currentSponserIndex]
                    ?.providerMatchId 
                  }&feedProvider=${ 
                  sponsoredEvents?.matchList?.[currentSponserIndex]
                    ?.feedProvider}`,

                  {
                    state: {
                      data: {
                        ...sponsoredEvents?.matchList?.[currentSponserIndex]
                      }
                    }
                  }
                );
              }}
            >
              {" "}
              {t("SB_RIGHT_SIDEBAR.GO_TO_EVENT")}
            </Button>
          </Grid>
        )}
      </Grid>
    </Grid>
  );
};

export default TopSponsoredEvent;
