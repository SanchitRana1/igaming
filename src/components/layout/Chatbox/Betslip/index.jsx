import React, { useCallback, useEffect } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
// import { BetslipWrapper } from '../style';
// import CustomRadio from '../../../common-ui/CustomRadio/CustomCheckbox';
import BetslipAmount from './BetslipAmount';
import { setBetType, setTabValue } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import NavTabs from './NavTabs';
import StackField from './StackField';
// import ShareBets from './ShareBets';
// import Bets from './Bets';
import BetslipContent from './BetslipContent';
import PlaceBetBtn from './PlaceBetBtn';
import ClearBtn from './ClearBtn';
import QuickBet from './QuickBet';
import Settings from './Settings';
import OpenBets from './OpenBets';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
// import Transactions from '../../../../pages/Sportsbook/MyBets/Transactions';

const CustomTabPanel = (props) => {
  const { children, value, index } = props;

  return value === index ? (
    <Box
      role="tabpanel"
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      className="betslip-tab-content-wrap"
      // className="betslip-tab-content-wrap betslip-content-error"
    >
      <Box height="100%">{children}</Box>
    </Box>
  ) : null;
};

const Betslip = () => {
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  const quickBet = useSelector((state) => state.sportsbook.betslip.quickBet);
  const tabValue = useSelector((state) => state.sportsbook.betslip.tabValue);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const value = isCombo ? 1 : 0;
  const dispatch = useDispatch();

  const handleTabChange = useCallback(
    (_, newValue) => {
      if (newValue === 1 || newValue === 0) {
        dispatch(setBetType({ isCombo: newValue === 1 }));
      }
      if (newValue === 2 && !isLoggedIn) {
        dispatch(toggleLoginModal());
        return;
      }
      dispatch(setTabValue(newValue));
    },
    [dispatch, isLoggedIn]
  );

  useEffect(() => {
    if (!isLoggedIn && tabValue === 2) {
      dispatch(setTabValue(0));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  return (
    <>
      {!quickBet ? (
        <>
          <Box className="betslip-wrap">
            <Box className="betslip-tabs-nav-wrap">
              <NavTabs value={tabValue} handleTabChange={handleTabChange} />
            </Box>

            {tabValue !== 2 ? (
              <Box
                role="tabpanel"
                id="simple-tabpanel-0"
                aria-labelledby="simple-tab-0"
                className="betslip-tab-content-wrap"
              >
                <BetslipContent isCombo={isCombo} tabValue={value} />
              </Box>
            ) : null}
            {tabValue === 2 ? (
              <CustomTabPanel value={tabValue} index={2}>
                <OpenBets />
                {/* <Transactions /> */}
              </CustomTabPanel>
            ) : null}
          </Box>

          <StackField />
          <Box className="place-bet-details-wrap">
            <Box className="place-bet-details-box">
              <BetslipAmount />
              <Box className="btn-box">
                <ClearBtn />
              </Box>
            </Box>
          </Box>

          <Box className="bet-btn-wrap">
            <Box className="bet-btn-box">
              <PlaceBetBtn />
            </Box>
            {/* <ShareBets /> */}
          </Box>
        </>
      ) : (
        <QuickBet />
      )}
      <Settings />
    </>
  );
};

export default Betslip;
