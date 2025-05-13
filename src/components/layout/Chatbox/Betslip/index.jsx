import React, { useCallback, useEffect } from 'react';
import { Box, Divider } from '@mui/material';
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
import BetSlipCardWrapper from '../../BetSlip/components/BetSlipCard/style';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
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
          <Box className="bet-slip-sub-header">
            <Box className="btn-tabs-box">
              <NavTabs value={tabValue} handleTabChange={handleTabChange} />
            </Box>

            <Divider />

            <Box className="clear-btn-box">
              <CustomButton buttonType="textButton">Clear All</CustomButton>
            </Box>
          </Box>

          <Box className="bet-slip-body">
            <Box className="bet-slip-body-inner">
              <BetSlipCardWrapper className={`bet-slip-card ${isCombo ? false : ''}`}>
                {tabValue !== 2 ? <BetslipContent isCombo={isCombo} tabValue={value} /> : null}
                {tabValue === 2 ? (
                  <CustomTabPanel value={tabValue} index={2}>
                    <OpenBets />
                  </CustomTabPanel>
                ) : null}
                <StackField />
              </BetSlipCardWrapper>
            </Box>
          </Box>

          <Box className="bet-slip-footer">
            <Box className="place-bet-details-box">
              <BetslipAmount />
              <Box className="btn-box">
                <ClearBtn />
              </Box>
            </Box>
          </Box>

          <PlaceBetBtn />
          {/* <ShareBets /> */}
        </>
      ) : (
        <QuickBet />
      )}
      <Settings />
    </>
  );
};

export default Betslip;
