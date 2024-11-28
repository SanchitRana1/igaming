/* eslint-disable no-nested-ternary */
import React, { useEffect, useRef, useState } from "react";

import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from "react-redux";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Pagination,
  PaginationItem,
  Skeleton,
  Typography
} from "@mui/material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import dayjs from "dayjs";
import utcPlugin from "dayjs/plugin/utc";
import { isMobile } from "react-device-detect";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";

import useStyles from "./Mybets.Style";
import DataAndDateFilter from "../../components/DataAndDateFilter/index";
import {
  MyBetFilter,
  DATE_FORMAT,
  settlementStatus,
  activeDefaultImage,
  MyBetFilterTabs
} from "../../utils/common/constants";
import {
  getBetListStart,
  getCashoutAmountStart,
  getMyBetsStart
} from "../../../redux-saga/redux/mybets/index";
import {
  getMarketName,
  getName,
  oddsConverter,
  outcomeTypeFormatter
  , processImageURL
} from "../../utils/common/functions";
import TeamImg from "../../components/TeamImg";
import CashoutHandler from "./CashoutHandler";
// import LocationFlag from "../../components/LocationFlag";

dayjs.extend(utcPlugin);
const Mybets = () => {
  const sportImgRef = useRef();
  const classes = useStyles();
  const [openCashout, setOpenCashOut] = useState({});
  const { t } = useTranslation()
  const dispatch = useDispatch();
  const { cashAmount, cashOutData } = useSelector(
    (state) => state.sportbook.mybets
  );
  const { language } = useSelector((state) => state.sportbook.languages);
  const { betListData, betListLoading, cashoutAmountBetSlipId } = useSelector(
    (state) => state.sportbook.mybets
  );

  const { myBetData, loading, cashAmountLoading } = useSelector(
    (state) => state.sportbook.mybets
  );
  const [calculatedStartDate, setCalculatedStartDate] = useState(null);
  const [calculatedEndDate, setCalculatedEndDate] = useState(null);

  const [cashOutConfirmation, setCashOutConfirmation] = useState(false);
  const [filterIndex, setfilterIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [openBetDetails, setOpenBetDetails] = useState();
  const oneMonthAgo = dayjs().subtract(1, "month");
  const [dateValue, setDateValue] = useState({
    startDate: oneMonthAgo,
    endDate: dayjs()
  });

  const getAndSetCalculatedDate = (fromDate, toDate) => {
    const startDate = fromDate && getStartDate(fromDate);
    const endDate = toDate && getEndDate(toDate);
    setCalculatedStartDate(startDate);
    setCalculatedEndDate(endDate);
    return { fromDate: startDate, toDate: endDate };
  };

  useEffect(() => {
    const { fromDate, toDate } = getAndSetCalculatedDate(
      dateValue?.startDate,
      dateValue?.endDate
    );
    dispatch(
      getMyBetsStart({
        page,
        limit: 10,
        fromDate,
        toDate
      })
    );
  }, [dispatch]);
  useEffect(() => {
    if (cashOutData?.cashOut) {
      const { fromDate, toDate } = getAndSetCalculatedDate(
        dateValue?.startDate,
        dateValue?.endDate
      );
      setfilterIndex(4);
      dispatch(
        getMyBetsStart({
          page,
          limit: 10,
          betSlipStatus: settlementStatus.cashout,
          fromDate,
          toDate
        })
      );
    }
  }, [dispatch, cashOutData?.cashOut]);

  const getStartDate = (fromDate = dayjs()) => dayjs(fromDate).startOf("day").utc().format();
  const getEndDate = (fromDate) => {
    const fromDateWithCurrentTime = dayjs(fromDate).endOf("day").utc().format();

    return fromDateWithCurrentTime;
  };

  const hanleOpenModal = (betSlipDetails) => {
    if (!openCashout?.[betSlipDetails?.betslipId]) {
      dispatch(
        getBetListStart({
          betslipId: betSlipDetails?.betslipId
        })
      );
      if (
        betSlipDetails?.settlementStatus === settlementStatus.InGame &&
        isMobile
      )
        dispatch(
          getCashoutAmountStart({
            betslipId: betSlipDetails?.betslipId
          })
        );
    }
    setOpenCashOut({
      [betSlipDetails?.betslipId]: !openCashout?.[betSlipDetails?.betslipId]
    });
  };

  const statusArr = (status) => {
    switch (status) {
      case MyBetFilter[4].CashOut:
        return settlementStatus.cashout;
      case MyBetFilter[1].InGame:
        return settlementStatus.InGame;
      case MyBetFilter[2].Won:
        return settlementStatus.Won;
      case MyBetFilter[3].Loss:
        return settlementStatus.Loss;
      case MyBetFilter[5].Refund:
        return settlementStatus.Refund;
      case MyBetFilter[6].HalfWon:
        return settlementStatus.HalfWon;
      case MyBetFilter[7].HalfLost:
        return settlementStatus.HalfLost;
      default:
        return MyBetFilter[0].All;
    }
  };

  const getBetslipTranslation = (status) => {
    switch (status) {
      case settlementStatus.InGame:
        return MyBetFilter[1].InGame;
      case settlementStatus.cashout:
        return MyBetFilter[4].CashOut;
      case settlementStatus.Won:
        return MyBetFilter[2].Won;
      case settlementStatus.Loss:
        return MyBetFilter[3].Loss;
      case settlementStatus.Refund:
        return MyBetFilter[5].Refund;
      case settlementStatus.HalfWon:
        return MyBetFilter[6].HalfWon;
      case settlementStatus.HalfLost:
        return MyBetFilter[7].HalfLost;
      default:
        return MyBetFilter[0].All;
    }
  };

  const handleClick = (status, index) => {
    const { fromDate, toDate } = getAndSetCalculatedDate(oneMonthAgo, dayjs());
    setPage(1);
    setDateValue({
      startDate: oneMonthAgo,
      endDate: dayjs()
    });
    setfilterIndex(index);
    dispatch(
      getMyBetsStart({
        page: 1,
        limit: 10,
        betSlipStatus:
          statusArr(status) === MyBetFilter[0].All ? null : statusArr(status),
        fromDate,
        toDate
      })
    );
  };

  const handleDateFilter = (startDate, endDate) => {
    setDateValue({
      startDate,
      endDate
    });
    const { fromDate, toDate } = getAndSetCalculatedDate(startDate, endDate);
    setPage(1);
    dispatch(
      getMyBetsStart({
        page: 1,
        limit: 10,
        betSlipStatus:
          Object.values(MyBetFilter[filterIndex])[0] === MyBetFilter[0].All
            ? null
            : statusArr(Object.values(MyBetFilter[filterIndex])[0]),
        fromDate,
        toDate
      })
    );
  };

  const handlePagination = (event, page) => {
    setPage(page);
    dispatch(
      getMyBetsStart({
        page,
        limit: 10,
        betSlipStatus:
          Object.values(MyBetFilter[filterIndex])[0] === MyBetFilter[0].All
            ? null
            : statusArr(Object.values(MyBetFilter[filterIndex])[0]),
        fromDate: calculatedStartDate,
        toDate: calculatedEndDate
      })
    );
  };

  const renderSkelton = () => (
    <>
      <Skeleton variant="rectangular" className={classes.skeletonWrap} />
      <Skeleton variant="rectangular" className={classes.skeletonWrap} />
      <Skeleton variant="rectangular" className={classes.skeletonWrap} />
      <Skeleton variant="rectangular" className={classes.skeletonWrap} />
    </>
  );

  const skeltonLoading = Array(10)
    .fill(null)
    .map((_, index) => renderSkelton());

  const getButtonClass = (status) => {
    let result;
    switch (status) {
      case "in game":
        result = "betinGameBtn";
        break;
      case "won":
        result = "betwinBtn";
        break;
      case "lost":
        result = "betlossBtn";
        break;
      case "cashout":
        result = "cashout";
        break;
      case "refund":
        result = "cashout";
        break;
      case "half_won":
        result = "betwinBtn";
        break;
      case "half_lost":
        result = "betlossBtn";
        break;
      default:
        result = "betinGameBtn";
    }
    return result;
  };

  const { selectedBetDisplayType } = useSelector((state) => state?.sportbook?.betDisplayType)



  const formattedAmount = (amount) =>new Intl.NumberFormat('en-CA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)

    

  return (
    <>
      <Grid className={classes.myBetsPageWrap}>
        <Grid className={classes.sportsAccordianHeading}>
          <img src="/images/sportsbook/mybets-heading-icon.svg" alt="Mybets" />

          <Typography>{t("SUBHEADER.MYBETS")}</Typography>
        </Grid>

        <Grid className={classes.mybetfilterContainer}>
          <DataAndDateFilter
            DateTimeFilter={MyBetFilterTabs}
            handleClick={handleClick}
            dateValue={dateValue}
            setDateValue={setDateValue}
            selectedTime={filterIndex}
            handleDateFilter={handleDateFilter}
            btnPrimaryActiveOnFilter={classes.btnPrimaryActiveDate}
            fromDateLimitProp={{
              disablePast: false,
              disableFuture: true,
              maxDate: dateValue?.endDate
            }}
            endDateLimitProp={{
              disablePast: false,
              disableFuture: true,
              minDate: dateValue?.startDate
            }}
            classes={classes}
            isdatacontainer
          />
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} lg={9}>
            <Grid className={classes.myBetsAccordian}>
              {loading ? (
                skeltonLoading
              ) : myBetData?.betSlipList?.length === 0 ? (
                <Grid>
                  <Grid align="center" className={classes.noBetsAvailable}>
                    <h3>{t("MYBETS.NO BETS AVAILABLE")}</h3>
                  </Grid>
                </Grid>
              ) : (
                myBetData?.betSlipList?.map((betSlipDetails) => {
                  const btnClass = getButtonClass(
                    betSlipDetails?.settlementStatus
                  );
                  return (
                    <Accordion
                      key={betSlipDetails?.betslipId}
                      expanded={!!openCashout?.[betSlipDetails?.betslipId]}
                      onChange={(e) => {
                        e.stopPropagation();
                        hanleOpenModal(betSlipDetails);
                      }}
                    >
                      <AccordionSummary
                        expandIcon={
                          <ArrowDropDownIcon className="expandArrow" />
                        }
                        aria-controls="panel1a-content"
                        id="panel1a-header"
                      >
                        <Grid container>
                          <Grid item xs={6} lg={2}>
                            <Grid className="accordion-content">
                              <Typography className="myBetLabel" variant="h4">
                                {t("SUBHEADER.DATE")}
                              </Typography>
                              <Typography className="myBetValue" variant="h4">
                                {dayjs(betSlipDetails?.createdAt).format(
                                  `${DATE_FORMAT} HH:mm:ss`
                                )}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Grid item xs={6} lg={2}>
                            <Grid className="accordion-content">
                              <Typography className="myBetLabel" variant="h4">
                                {t("SUBHEADER.AMOUNT")}
                              </Typography>
                              <Typography className="myBetValue" variant="h4">
                                CA$ {formattedAmount(betSlipDetails?.stake)}
                                {/* {parseFloat(betSlipDetails?.stake)?.toFixed(2)} */}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Grid item xs={6} lg={2}>
                            <Grid className="accordion-content">
                              <Typography className="myBetLabel" variant="h4">
                                {t("SB_RIGHT_SIDEBAR.POTENTIAL WIN")}
                              </Typography>
                              <Typography className="myBetValue" variant="h4">
                              {betSlipDetails?.possibleWinAmount &&
                                  betSlipDetails?.settlementStatus ===
                                  settlementStatus.InGame &&    "CA$"} {betSlipDetails?.possibleWinAmount &&
                                  betSlipDetails?.settlementStatus ===
                                  settlementStatus.InGame
                                  ?
                                  formattedAmount(betSlipDetails?.possibleWinAmount)
                                  
                                  // parseFloat(betSlipDetails?.possibleWinAmount)?.toFixed(2)
                                  : "-"}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Grid item xs={6} lg={2}>
                            <Grid className="accordion-content">
                              <Typography className="myBetLabel" variant="h4">
                                {betSlipDetails?.settlementStatus ===
                                  settlementStatus?.cashout
                                  ? t("SUBHEADER.CASHOUT")
                                  : t("SUBHEADER.WIN_AMOUNT")}
                              </Typography>
                              <Typography
                                className={`myBetValue ${betSlipDetails?.settlementStatus ===
                                  settlementStatus?.Loss && "loss"
                                  }
                                  ${betSlipDetails?.settlementStatus ===
                                  settlementStatus?.Won && "won"
                                  }`}
                                variant="h4"
                              >
                        {
  (betSlipDetails?.settlementStatus === settlementStatus?.cashout) || 
  (betSlipDetails?.settlementStatus === settlementStatus?.Won ||
   betSlipDetails?.settlementStatus === settlementStatus?.HalfLost ||
   betSlipDetails?.settlementStatus === settlementStatus?.HalfWon) 
  ? "CA$" 
  : null
}{betSlipDetails?.settlementStatus ===
                                  settlementStatus?.cashout
                                  ?                                   
                                  formattedAmount(betSlipDetails?.cashoutAmount)
                                  // parseFloat(
                                  //   betSlipDetails?.cashoutAmount
                                  // )?.toFixed(2)
                                  : betSlipDetails?.settlementStatus ===
                                    settlementStatus?.Loss                                  

                                    ? "-"
                                    : betSlipDetails?.settlementStatus ===
                                      settlementStatus?.Won ||
                                      betSlipDetails?.settlementStatus ===
                                      settlementStatus?.HalfLost ||
                                      betSlipDetails?.settlementStatus ===
                                      settlementStatus?.HalfWon
                                      ?
                                         betSlipDetails?.creditAmount
                                        ?  formattedAmount(betSlipDetails?.creditAmount)
                                         : "-"
                                     
                                        
                                      // betSlipDetails?.creditAmount
                                      //   ? parseFloat(
                                      //     betSlipDetails?.creditAmount
                                      //   )?.toFixed(2)
                                        // : "-"
                                      : "-"}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Grid item xs={12} lg={4} md={12}>
                            <Grid
                              className="betStatusbtn"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                            >
                              <Button className={btnClass} variant="contained">
                                {t(
                                  getBetslipTranslation(
                                    betSlipDetails?.settlementStatus
                                  )
                                )}
                              </Button>
                              {isMobile && (
                                <Button
                                  className="viewEventBtn"
                                  variant="contained"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    hanleOpenModal(betSlipDetails);
                                  }}
                                >
                                  {t("MYBETS.VIEW_EVENT")}
                                  {!openCashout[betSlipDetails?.betslipId] ? (
                                    <ArrowDropDownIcon size={20} />
                                  ) : (
                                    <ArrowDropUpIcon size={20} />
                                  )}
                                </Button>
                              )}

                              {betSlipDetails?.settlementStatus ===
                                settlementStatus?.InGame &&
                                !isMobile && (
                                  <Button
                                    className="betcashoutBtn"
                                    variant="contained"
                                    disabled={cashAmountLoading}
                                    onClick={() => {
                                      setOpenBetDetails(betSlipDetails);
                                      dispatch(
                                        getCashoutAmountStart({
                                          betslipId: betSlipDetails?.betslipId
                                        })
                                      );
                                      setCashOutConfirmation(true);
                                    }}
                                  >
                                    {cashAmountLoading &&
                                      cashoutAmountBetSlipId ==
                                      betSlipDetails?.betslipId ? (
                                      <CircularProgress
                                        className={classes.cashoutBtnLoader}
                                        size="1.5rem"
                                      />
                                    ) : (
                                      t("SUBHEADER.CASHOUT")
                                    )}
                                  </Button>
                                )}
                            </Grid>
                          </Grid>
                        </Grid>
                      </AccordionSummary>
                      <AccordionDetails>
                        {betListLoading ? (
                          <Grid display="flex" justifyContent="center">
                            <CircularProgress
                              size={30}
                              className={classes.circulerLoader}
                            />
                          </Grid>
                        ) : (
                          <Grid className={classes.betDetailsContainer}>
                            <Grid className="betDetails">
                          <Button      
                          disabled                     
                          className={classes.betTypeStatus}>
                          {betListData?.betList?.[0]?.betType === 1 && "Single"}
                          {betListData?.betList?.[0]?.betType === 2 && "Combo"}
                            </Button>    <Typography
                                className="matchDetails"
                                textAlign="center"
                              >
                                <span>
                                  {`Betslip ID - ${betListData?.betList?.[0]?.betslipId}`}
                                </span>
                              </Typography>
                            </Grid>
                            {betListData?.betList?.[0]?.Bets?.map(
                              (betList, index) => {
                                const betSettlementClass = getButtonClass(
                                  betList?.settlementStatus
                                );
                                return (
                                  <Grid
                                    className="betDetails"
                                    key={betList?.id}
                                  >
                                    <Typography
                                      className="matchDetails"
                                      variant="span"
                                    >
                                      <img
                                        style={{
                                          width: "16px",
                                          height: "16px"
                                        }}
                                        src={
                                          betList?.sport?.activeImageUrl
                                        }
                                        alt="Sports Icon"
                                        className={classes.sportImages}
                                        onError={() => {
                                          if (sportImgRef?.current) {
                                            sportImgRef.current.src =
                                              activeDefaultImage;
                                          }
                                        }}
                                        ref={sportImgRef}
                                      />
                                      {/* <LocationFlag
                                        locationId={
                                          flagsData[
                                            getName(betList?.countryName, "en")
                                          ]
                                        }
                                      /> */}
                                      {getName(betList?.countryName, language)}
                                      <img
                                        src="/images/sportsbook/right-arrow.svg"
                                        alt="Events"
                                      />
                                      {getName(
                                        betList?.Tournament?.tournamentName,
                                        language
                                      )}{" "}
                                      {" - "}
                                      {dayjs(
                                        betList?.matchList?.matchDate
                                      ).format(`${DATE_FORMAT} HH:mm:ss`)}
                                      {" - "}
                                      <span> ID {betList?.betId} </span>{" "}
                                    </Typography>
                                    <Typography className="matchDetails">
                                      {getMarketName(
                                        getName(
                                          betList?.homeTeam?.teamName,
                                          language
                                        ),
                                        getName(
                                          betList?.awayTeam?.teamName,
                                          language
                                        ),

                                        {
                                          market: [betList?.Market],
                                          outcomes: [
                                            {
                                              type: betList?.outcomeType,
                                              specialBetValue:
                                                betList?.specialBetValue,
                                              variant: betList?.variant
                                            }
                                          ]
                                        },
                                        language,
                                        betList?.feedProvider
                                      )}
                                      <img
                                        src="/images/sportsbook/right-arrow.svg"
                                        alt="Events"
                                      />
                                      {outcomeTypeFormatter({
                                        outcome: {
                                          type: betList?.outcomeType,
                                          specialBetValue:
                                            betList?.specialBetValue,
                                          variant: betList?.variant
                                        },
                                        homeTeamName: getName(
                                          betList?.homeTeam?.teamName,
                                          language
                                        ),
                                        awayTeamName: getName(
                                          betList?.awayTeam?.teamName,
                                          language
                                        ),
                                        providerMarketId:
                                          betList?.Market?.providerMarketId,
                                        feedProvider: betList?.feedProvider,
                                        language,
                                        subTypeId: betList?.Market?.subTypeId
                                      })}
                                      <Typography ml="0.5rem">
                                        {oddsConverter(betList?.price, selectedBetDisplayType)}
                                      </Typography>
                                    </Typography>
                                    <Grid className="matchName">
                                      <Typography>
                                        <TeamImg
                                          id={betList?.homeTeam?.providerTeamId}
                                          imageUrl={betList?.homeTeam?.imageUrl}
                                        />
                                        {getName(
                                          betList?.homeTeam?.teamName,
                                          language
                                        )}
                                      </Typography>
                                      <Typography>vs</Typography>
                                      <Typography>
                                        <TeamImg
                                          id={betList?.awayTeam?.providerTeamId}
                                          imageUrl={betList?.awayTeam?.imageUrl}
                                        />
                                        {getName(
                                          betList?.awayTeam?.teamName,
                                          language
                                        )}
                                      </Typography>
                                    </Grid>
                                    <Grid className="betStatusbtn">
                                      {!(
                                        betSlipDetails?.settlementStatus ===
                                        settlementStatus.cashout
                                      ) &&
                                        betList?.settlementStatus && (
                                          <Button
                                            className={betSettlementClass}
                                            variant="contained"
                                            disabled
                                          >
                                            {t(
                                              getBetslipTranslation(
                                                betList?.settlementStatus
                                              )
                                            )}{" "}
                                          </Button>
                                        )}

                                      {betSlipDetails?.settlementStatus ===
                                        settlementStatus.InGame &&
                                        betList?.settlementStatus == null && (
                                          <Button
                                            className={betSettlementClass}
                                            variant="contained"
                                            disabled
                                          >
                                            {t(
                                              getBetslipTranslation(
                                                settlementStatus.InGame
                                              )
                                            )}
                                          </Button>
                                        )}
                                    </Grid>
                                  </Grid>
                                );
                              }
                            )}
                          </Grid>
                        )}

                        {betSlipDetails?.settlementStatus ===
                          settlementStatus?.InGame &&
                          cashAmount > 0 &&
                          isMobile && (
                            <Button
                              className="betcashoutBtn"
                              variant="contained"
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                setOpenBetDetails(betSlipDetails);
                                setCashOutConfirmation(true);
                              }}
                            >
                              {t("SUBHEADER.CASHOUT")}
                            </Button>
                          )}
                      </AccordionDetails>
                    </Accordion>
                  );
                })
              )}

              {myBetData?.totalPage > 1 && !loading ? (
                <Pagination
                  className={classes.paginationWrap}
                  page={page}
                  count={myBetData?.totalPage}
                  onChange={handlePagination}
                  renderItem={(item) => (
                    <PaginationItem
                      components={{
                        next: () => (
                          <IconButton
                            disableRipple
                            className={classes.paginationIconWrap}
                          >
                            <ArrowRightIcon />
                          </IconButton>
                        ),
                        previous: () => (
                          <IconButton
                            disableRipple
                            className={classes.paginationIconWrap}
                          >
                            <ArrowLeftIcon />
                          </IconButton>
                        )
                      }}
                      {...item}
                    />
                  )}
                />
              ) : null}
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      {cashAmount > 0 && (
        <CashoutHandler
          betListData={openBetDetails}
          setCashOutConfirmation={setCashOutConfirmation}
          cashOutConfirmation={cashOutConfirmation}
        />
      )}
    </>
  );
}

export default Mybets
