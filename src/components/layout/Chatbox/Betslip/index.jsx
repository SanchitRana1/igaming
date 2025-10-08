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
import OpenMyBets from './OpenBets';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import BetSlipCardWrapper from '../../BetSlip/components/BetSlipCard/style';
import EmptyBetSlip from './EmptyBetSlip';

const Betslip = ({ selectedTab }) => {
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  const quickBet = useSelector((state) => state.sportsbook.betslip.quickBet);
  const tabValue = useSelector((state) => state.sportsbook.betslip.tabValue);
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  const betPlaced = useSelector((state) => state.sportsbook.betslip.betPlaced);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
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
      if (selectedTab === 'betSlip') {
        dispatch(setTabValue(newValue));
      } else {
        dispatch(setTabValue(newValue || 2));
      }
    },
    [dispatch, isLoggedIn, selectedTab]
  );
  useEffect(() => {
    if (!isLoggedIn && tabValue === 2) {
      dispatch(setTabValue(0));
    }
  }, [isLoggedIn, dispatch, tabValue]);

  useEffect(() => {
    if (selectedTab === 'betSlip') {
      dispatch(setTabValue(0));
    } else if (selectedTab === 'myBets') {
      dispatch(setTabValue(2));
    }
  }, [selectedTab, dispatch]);

  return (
    <>
      {!quickBet ? (
        <>
          <Box className="bet-slip-sub-header">
            <Box className="btn-tabs-box">
              <NavTabs
                value={tabValue}
                handleTabChange={handleTabChange}
                isLoggedIn={isLoggedIn}
                selectedTab={selectedTab}
              />
            </Box>

            <Divider />

            <Box className="clear-btn-box">{tabValue < 2 && <ClearBtn tabValue={tabValue} />}</Box>
          </Box>

          <Box className="bet-slip-body">
            <Box className="bet-slip-body-inner">
              <BetSlipCardWrapper
                className={`bet-slip-card-wrapper 
                  ${bets.length === 0 ? 'empty-bet-slip-bets' : ''}`}
                //  ${isCombo ? 'multiple-bets' : ''}
              >
                {tabValue < 2 ? <BetslipContent isCombo={isCombo} tabValue={value} /> : null}
                {tabValue === 2 || tabValue === 3 ? <OpenMyBets tabValue={tabValue} /> : null}
                {tabValue !== 2 && tabValue !== 3 && !betPlaced && bets.length === 0 && <EmptyBetSlip />}
              </BetSlipCardWrapper>
            </Box>
          </Box>
          {tabValue < 2 ? (
            <Box className="bet-slip-footer">
              {tabValue === 1 && bets.length > 0 ? <StackField /> : null}
              <Box className="bet-place-list-text-wrap">
                <BetslipAmount />
              </Box>

              <PlaceBetBtn />
            </Box>
          ) : null}
        </>
      ) : (
        <QuickBet />
      )}
      <Settings />
    </>
  );
};

export default Betslip;
