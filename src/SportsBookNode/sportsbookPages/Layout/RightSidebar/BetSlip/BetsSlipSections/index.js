import React, { useEffect, useState } from "react";

import { Button, CircularProgress, Grid, Tab, Tabs, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { getAuthToken } from "helpers/cookie.helpers";
import useStyles from "../Betslip.styles";
import { ClearAllBat, placebetStart, removeBet, setLocalError } from "../../../../../../redux-saga/redux/betslip/index";
import MultiBet from "../MultiBet";
import SingleBet from "../SingleBet/index";
import { setUserLoginPopup } from "../../../../../../redux-saga/redux/authentication/index";
import { openErrorToaster } from "helpers/toaster.helpers";
// import toast from "helpers/toaster.helpers";
// import { handleOpenLoginRedux } from "../../../../../../redux-saga/redux/auth/authentication";


const BetslipSections = ({
  serverErrorMsg,
  localErrorMsg,
  betType,
  setBetValue,
  openBetSlip,
  setOpenBetSlip,
  timer,
  setTimer
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isLoggedIn = !!getAuthToken()
  const { possibleWinAmount } = useSelector((state) => state.sportbook.betslip);
  const { userInfo ,timerDelay} = useSelector((state) => state?.sportbook?.userInfo) || {}
  const loading = useSelector((state) => state.sportbook.betslip.loading);
  const bets = useSelector((state) => state.sportbook.betslip.bets);
  const stake = useSelector((state) => state.sportbook.betslip.stake);
  const isFastBet = useSelector((state) => state.sportbook.betslip.isFastBet);
  const betLimit = useSelector((state) => state.sportbook.betslip.betlimit);

  const [comboError , setComboError] = useState(null)

  const classes = useStyles();
  const floatStake =
    betType === 0 ? parseFloat(bets?.[0]?.stake) : parseFloat(stake);
  const commonWinAmount =
    betType === 0
      ? parseFloat(bets[0]?.odds) * parseFloat(bets[0]?.stake)
      : possibleWinAmount;


      useEffect(()=>{
if(bets.length >= 0){
  setComboError(null)
}
  },[bets?.length])

  const handleRemoveBet = (betInfo) => {
    dispatch(
      removeBet({
        ...betInfo
      })
    );
  };
  const handleChangeBetType = (newValue) => {
    setBetValue(newValue);
  };
  const isBetsValid = (bet) => {
    //  DON't REMOVE THIS CODE
    const maxWinAmount = parseFloat(betLimit?.maxWinAmount);
    const floatStake = parseFloat(bet?.stake) || 0;
    const maxBetAmount = parseFloat(betLimit?.maxBetAmount);
    const passibleWin = parseFloat(bet?.stake) * parseFloat(bet?.odds);
    const minBetAmount = parseFloat(betLimit?.minBetAmount);
    if (
      !floatStake ||
      floatStake <= 0 ||
      floatStake > maxBetAmount ||
      passibleWin > maxWinAmount ||
      (floatStake && floatStake < minBetAmount)
    ) {
      dispatch(setLocalError(true));
      return;
    }
    // let totalStake = bets?.reduce((accumlator, current) => {
    //   return parseFloat(current.stake) + parseFloat(accumlator);
    // }, 0);
    // if (parseFloat(walletAmount) < parseFloat(totalStake)) {
    //   dispatch(setLocalError("SB_HOME.STAKE_IS_GREATER_THAN_VALUE"));
    //   return;
    // }
    // if (floatStake < minBetAmount) {
    //   toast.error(
    //     t("SB_RIGHT_SIDEBAR.MIN_BET_AMOUNT_SHOULD_BE") + " " + minBetAmount
    //   );
    //   return;
    // }
    // if (floatStake > maxBetAmount) {
    //   toast.error(t("SB_RIGHT_SIDEBAR.MAXIMUM_BET_AMOUNT_LIMIT_EXCEED"));
    //   return;
    // }
    return true;
  };

  const isStakeError =
    localErrorMsg &&
    (betType === 0 ? bets?.length === 1 : bets?.length > 1) &&
    floatStake <= 0;
  const isMaxWinError =
    localErrorMsg &&
    (betType === 0 ? bets?.length === 1 : bets?.length > 1) &&
    Number(commonWinAmount) > Number(betLimit?.maxWinAmount);
  const isMaxBetAmountError =
    localErrorMsg &&
    (betType === 0 ? bets?.length === 1 : bets?.length > 1) &&
    floatStake > betLimit?.maxBetAmount;
  const isMinBetAmountError = !!(
    localErrorMsg &&
    (betType === 0 ? bets?.length === 1 : bets?.length > 1) &&
    floatStake &&
    floatStake < betLimit?.minBetAmount
  );

  const formattedLimiAmount = (amount) =>new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)




  return (
    <Grid className={classes.betslipSection} >
      <Grid className={`${classes.betslipContentWrap} ${!openBetSlip ? 'betslipContentWrap_Hide' : ''}`}>
        <Grid className={classes.betslipTabsWrap}>
          <Tabs value={betType} aria-label="basic tabs example">
            <Tab
              onClick={() => handleChangeBetType(0)}
              disableRipple
              value={0}
              key={0}
              label={t("SB_RIGHT_SIDEBAR.SINGLE")}
              className={classes.singleComboBtn}
            />
            <Tab
         onClick={() => {
          if (bets?.length > 1) {            
              handleChangeBetType(1);
          } else if (bets?.length <= 1) {
            setComboError("Please select two or more bets to place a combo bet.")
              // openErrorToaster({ message: "Please select two or more bets to place a combo bet." });
          }
      }}
              disableRipple
              value={1}
              key={1}
              label={t("SB_RIGHT_SIDEBAR.COMBO")}
              className={classes.singleComboBtn}
            />
          </Tabs>
        </Grid>
        {bets?.length === 0 && (
          <Grid
           className={classes.emptyBetslip}
          >
              
         <Typography> Bet Slip is Empty.</Typography>
         <Typography className={classes.bettingNow} >Start Betting Now!</Typography>

          </Grid>
        )}
        {betType === 1 ? (
          <MultiBet handleRemoveBet={handleRemoveBet} />
        ) : (
          <SingleBet handleRemoveBet={handleRemoveBet} />
        )}

{comboError &&  <Typography className={classes.error}>
                  {comboError}
                </Typography>}

        <Grid className={classes.betslipBottomSection}>
          <Grid className={classes.betUserSection}>
            {!isLoggedIn ? (
              <Grid className={classes.betUser}>
                <img src="/images/sportsbook/bet-user.svg" alt="User" />
                <Typography className={classes.cursorPointer} onClick={()=>dispatch(setUserLoginPopup(true))} >
                  {t("SB_RIGHT_SIDEBAR.PLEASE LOGIN TO BET")}
                </Typography>
              </Grid>
            ) : (
              ""
            )}
            {serverErrorMsg && (
              <>
                <Typography className={classes.error}>ERROR :</Typography>
                <Typography className={classes.error}>
                  {serverErrorMsg}
                </Typography>
              </>
            )}
            {(isMaxBetAmountError ||
              isStakeError ||
              isMaxWinError ||
              isMinBetAmountError) && (
                <Typography className={classes.error}>ERROR :</Typography>
              )}
            {isStakeError && (
              <Typography className={classes.error}>
                {t("SB_RIGHT_SIDEBAR.SINGLEBET_LIMIT_ERROR")}
              </Typography>
            )}
            {isMaxBetAmountError && (
              <Typography className={classes.error}>
                {t("SB_RIGHT_SIDEBAR.MAXIMUM_BET_AMOUNT_LIMIT_EXCEED") +
                  formattedLimiAmount(betLimit?.maxBetAmount)}
              </Typography>
            )}
            {isMaxWinError && (
              <Typography className={classes.error}>
                {t("SB_RIGHT_SIDEBAR.MAXIMUM_WIN_AMOUNT_LIMIT_EXCEED") +
                 formattedLimiAmount(betLimit?.maxWinAmount)}
              </Typography>
            )}
            {isMinBetAmountError && (
              <Typography className={classes.error}>
                {`${t("SB_RIGHT_SIDEBAR.MIN_BET_AMOUNT_SHOULD_BE")
                  } ${formattedLimiAmount(betLimit?.minBetAmount)}`}
              </Typography>
            )}
            <Grid className={classes.betPlaceBtn} id="placebetBtn">
              <Button
                onClick={() => {
                  // if (!isLoggedIn) {
                  //   dispatch(handleOpenLoginRedux());
                  //   return;
                  // }

                  // if(userInfo?.Wallet?.limit?.daily_bet_limit > userInfo?.Wallet?.limit?.total_todays_place_bet){
                  //   toast.error('Todays bet limit is exceeded');
                  //   return;
                  // }
                  
                  if (betType === 0) {
                    for (let i = 0; i < bets?.length; i++) {
                      if (!isBetsValid(bets[i])) {
                        return;
                      }
                    }
                  } else {
                    const maxWinAmount = parseFloat(betLimit?.maxWinAmount);

                    const maxBetAmount = parseFloat(betLimit?.maxBetAmount);
                    const minBetAmount = parseFloat(betLimit?.minBetAmount);
                    const passibleWin = parseFloat(possibleWinAmount);
                    if (
                      !floatStake ||
                      floatStake <= 0 ||
                      floatStake > maxBetAmount ||
                      passibleWin > maxWinAmount ||
                      (floatStake && floatStake < minBetAmount)
                    ) {
                      dispatch(setLocalError(true));
                      return;
                    }
                  }

                  if (isLoggedIn || floatStake > 0) {
                    const updatedBets = bets.map((bet) => ({
                      ...bet,
                      outcomeType: bet?.outcomeType?.type
                    }
                  
                  ));
if(timerDelay > 0) {

  setTimeout(()=>{ dispatch(
    placebetStart({
      betType: betType === 0 ? "1" : "2",
      bets: updatedBets,
      stake: floatStake,
      isFastBet
    }) 
  )}
  ,timerDelay)
  setTimer(timerDelay)    
}else {
  dispatch(
  placebetStart({
    betType: betType === 0 ? "1" : "2",
    bets: updatedBets,
    stake: floatStake,
    isFastBet
  }) )
}

            
                  }
                }}
                disabled={!!(loading || bets?.length === 0 || !isLoggedIn || timer > 0)}
                variant="contained"
                className={classes.btnSecondary}
              >
                {loading ? (
                  <Grid className={classes.circulerLoader}>
                    <CircularProgress size={20} />
                  </Grid>
                ) :
                  t("SB_RIGHT_SIDEBAR.PLACEBET")
                }
              </Button>
            </Grid>
            {bets?.length > 0 && (
              <Grid className={classes.removeBetsWrap}>
                <Button
                  type="button"
                  onClick={() => {
                    dispatch(ClearAllBat());
                  }}
                  variant="contained"
                  className={classes.btnPrimary}
                >
                  <img src="/images/sportsbook/trash.svg" alt="Trash" />
                  <Typography>
                    {t("SB_RIGHT_SIDEBAR.REMOVE ALL BETS")}
                  </Typography>
                </Button>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
}

export default React.memo(BetslipSections);
