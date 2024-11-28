import React, { Suspense, useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { Grid, Typography, IconButton, } from "@mui/material";
import { isMobile } from "react-device-detect";
import { useDispatch, useSelector } from "react-redux";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';

// import Modal from "../../../MyBets/HOC/Modal";
import useStyles from "./Betslip.styles";
import {
  addBet,
  setChangeOdd,
  // setIsFastBet,
  setSwitchToCombo
} from "../../../../../redux-saga/redux/betslip/index";
import { loadState } from "../../../../utils/common/functions";

// import QuickBetModal from "./QuickBetModal";

const BetslipSections = React.lazy(() => import("./BetsSlipSections/index"));
const BetSlip = ({ handleBetslipMobile, openBetslipMobile }) => {
  const [isBetsRestored, setIsBetsRestored] = useState(false);
  const [marginTop, setMarginTop] = useState(() =>
    !isMobile && window.innerHeight < "600" ? "0" : "0"
  );
  const [openBetSlip, setOpenBetSlip] = useState(false)
  const [selectedOddCondition, setselectedOddCondition] = useState("Accept Any Odds")

  const classes = useStyles();
  const { t } = useTranslation();
  const [betType, setBetValue] = useState(0);
  const [timer, setTimer] = useState(null)
  // const [quickBet, setQuickBet] = useState(false);

  const dispatch = useDispatch();

  const serverErrorMsg = useSelector(
    (state) => state.sportbook.betslip.serverErrorMsg
  );
  const localErrorMsg = useSelector(
    (state) => state.sportbook.betslip.localErrorMsg
  );

  const bets = useSelector((state) => state.sportbook.betslip.bets);

  // const isFastBet = useSelector((state) => state.sportbook.betslip.isFastBet);
  const switchToCombo = useSelector(
    (state) => state.sportbook.betslip.switchToCombo
  );

  useEffect(() => {
    if (betType === 1 && bets?.length <= 1) setBetValue(0);
    if (betType === 0 && bets.length === 2 && !switchToCombo) {
      dispatch(setSwitchToCombo(true));
      setBetValue(1);
    }
    if (betType === 0 && bets.length === 0) {
      dispatch(setSwitchToCombo(false));
      setBetValue(0);
    }
  }, [betType, bets]);


  useEffect(() => {
    if (bets?.length) {
      setOpenBetSlip(true)
    }
  }, [bets?.length])

  useEffect(() => {
    if (!isMobile && window.innerHeight < "600") {
      // setMarginTop("80%");
    }
    if (!isMobile && window.innerHeight > "600") {
      // setMarginTop("97%");
    }
  }, [window.innerHeight]);

  useEffect(() => {
    const persistedState = loadState("statesportbook");
    const persistedBets = persistedState?.sportbook?.betslip?.bets;
    if (persistedBets?.length && !isBetsRestored) {
      bets?.forEach((bet) => {
        dispatch(addBet(bet));
      });
      setIsBetsRestored(true);
    }
  }, [dispatch, isBetsRestored]);

  // const handleFastBet = () => {
  //   if (!quickBet && isFastBet) {
  //     setQuickBet(true);
  //   } else if (!isFastBet) {
  //     dispatch(setIsFastBet(true));
  //   }
  // };

  // const toggleQuickBetModal = () => {
  //   setQuickBet(!quickBet);
  // };
  // const handleChangeQuickBet = (status) => {
  //   dispatch(setIsFastBet(status));
  //   setQuickBet(false);
  // };


  useEffect(() => {
    setTimeout(() => {
      if (timer > 0) setTimer(timer - 1000)
    }, 1000)
  }, [timer])



  const OddCondition = [
    { status: "Accept Any Odds" },
    { status: "Accept Only Higher Odds" },
    { status: "No Odds Changes Accepted" }
  ]


  const handleChangeOdd = (condition) => {
    setselectedOddCondition(condition?.status)
    const OddIndex = OddCondition?.findIndex((oddStatus) => oddStatus?.status === condition?.status)
    dispatch(setChangeOdd(OddIndex))
  }

  return (
    <Grid
      className={classes.betslipContainer}
      style={{ marginTop }}
      id="betSlipBox"
    >
      <Grid
        className={classes.betslipHeader}
        onClick={() => isMobile ? handleBetslipMobile() : setOpenBetSlip(prev => !prev)}
      >
        <Grid className={classes.betslipHeaderLeft}>
          <img src="/images/sportsbook/betslip.svg" alt="Betslip" />
          <Typography>{t("SB_RIGHT_SIDEBAR.BETSLIP")}</Typography>
          <Grid className={bets?.length && classes.betcount} id="betslipId">
            {serverErrorMsg || localErrorMsg ? (
              <img
                src="/images/sportsbook/betslipcount.svg"
                alt="betslipcount"
                className={classes.betslipErrorImg}
              />
            ) : bets?.length ? (
              bets?.length
            ) : null}
          </Grid>
          <IconButton className={`${!isMobile && `toggle-btn ${openBetSlip ? 'toggle-btn-active' : ''}`} ${isMobile && `toggle-btn ${openBetslipMobile ? '' : 'toggle-btn-active'}`}`}>
            <ArrowDropDownIcon />
          </IconButton>          
  
          </Grid>


          {timer > 0 &&
          <>
          <Typography className={classes.SecondsText}> S</Typography>  <Grid className={classes.timerContainer}>
            {parseInt(Math.floor(timer / 1000))}
            </Grid>
            </>
           }
          
          {/* <FormControlLabel
            value="start"
            control={<Switch />}
            label="Quick Bet"
            labelPlacement="start"
            className="switch-btn"
          /> */}
       
        {/* <Grid className={classes.betslipHeaderRight}>
          <Typography variant="span">
            {t("SB_RIGHT_SIDEBAR.FAST_BET")}
          </Typography>
          <Switch onClick={handleFastBet} checked={isFastBet} />
          <Modal
            isShowing={quickBet}
            maxWidth={isMobile ? "85%" : "100%"}
            maxHeight={isMobile ? "90%" : "100%"}
            className={classes.quickModal}
            hide={toggleQuickBetModal}
            content={
              <DialogContent>
                <QuickBetModal
                  handleButtonClick={handleChangeQuickBet}
                  placeBet={false}
                />
              </DialogContent>
            }
          ></Modal>
        </Grid> */}
      </Grid>

      <Grid className={classes.oddConditionWrapper}>
        <Accordion>
          <AccordionSummary
            expandIcon={<ArrowDropDownIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography className={classes.selectedOdd}>{selectedOddCondition}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {OddCondition?.map((condition) => (
              <Typography key={condition?.status} onClick={() => { handleChangeOdd(condition) }}>
                {condition?.status}
              </Typography>
            ))}
          </AccordionDetails>
        </Accordion>

      </Grid>

      <Suspense>
        <BetslipSections
          setTimer={setTimer}
          timer={timer}
          betType={betType}
          serverErrorMsg={serverErrorMsg}
          localErrorMsg={localErrorMsg}
          setBetValue={setBetValue}
          openBetSlip={openBetSlip}
          setOpenBetSlip={setOpenBetSlip}
        />
      </Suspense>
    </Grid>
  );
}
export default BetSlip;
