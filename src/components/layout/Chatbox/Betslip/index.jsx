import React, { useCallback, useEffect, useRef } from 'react';
import { Box, Divider } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
// import { BetslipWrapper } from '../style';
// import CustomRadio from '../../../common-ui/CustomRadio/CustomCheckbox';
import BetslipAmount from './BetslipAmount';
import { setBetType, setTabValue, setOpenBetSlip } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import NavTabs from './NavTabs';
import StackField from './StackField';
// import ShareBets from './ShareBets';
// import Bets from './Bets';
import BetslipContent from './BetslipContent';
import PlaceBetBtn from './PlaceBetBtn';
import ClearBtn from './ClearBtn';
import ReuseBtn from './ReuseBtn';
import QuickBet from './QuickBet';
// import Settings from './Settings';
import OpenMyBets from './OpenBets';
import { setIsChatBoxOpen, toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import { navigateToPage } from '../../../../helpers/store-operations';
import BetSlipCardWrapper from '../../BetSlip/components/BetSlipCard/style';
import EmptyBetSlip from './EmptyBetSlip';

const Betslip = ({ selectedTab }) => {
  const { t } = useTranslation();
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  const quickBet = useSelector((state) => state.sportsbook.betslip.quickBet);
  const tabValue = useSelector((state) => state.sportsbook.betslip.tabValue);
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  const recentBets = useSelector((state) => state.sportsbook.betslip.recentBets);
  const usingRecent = !(bets && bets.length > 0) && recentBets && recentBets.length > 0;
  const reuseClicked = useSelector((state) => state.sportsbook.betslip.reuseClicked);
  const betPlaced = useSelector((state) => state.sportsbook.betslip.betPlaced);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  //  const openBetslipSettings = useSelector((state) => state.UI.openBetslipSettings);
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

  const prevSelectedTabRef = useRef(selectedTab);
  useEffect(() => {
    if (prevSelectedTabRef.current !== selectedTab) {
      if (selectedTab === 'myBets') {
        dispatch(setTabValue(2));
      } else if (selectedTab === 'betSlip') {
        dispatch(setTabValue(isCombo ? 1 : 0));
      }
      prevSelectedTabRef.current = selectedTab;
    }
    if (usingRecent && reuseClicked) {
      dispatch({ type: 'betslip/setReuseClicked', payload: false });
    }
  }, [selectedTab, dispatch, isCombo, usingRecent, reuseClicked]);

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

            <Box className="clear-btn-box">
              {tabValue < 2 && recentBets && recentBets.length > 0 && (
                <Box sx={{ marginRight: 'auto' }}>
                  <ReuseBtn />
                </Box>
              )}
              {tabValue < 2 && <ClearBtn tabValue={tabValue} />}
            </Box>
          </Box>

          <Box className="bet-slip-body">
            <Box className="bet-slip-body-inner">
              <BetSlipCardWrapper
                className={`bet-slip-card-wrapper 
                  ${bets?.length === 0 ? '' : ''}`}
                //  ${isCombo ? 'multiple-bets' : ''}
              >
                {tabValue < 2 && (bets.length > 0 || recentBets.length > 0) ? (
                  <BetslipContent isCombo={isCombo} tabValue={value} />
                ) : null}
                {tabValue === 2 || tabValue === 3 ? <OpenMyBets tabValue={tabValue} /> : null}
                {tabValue !== 2 && tabValue !== 3 && !betPlaced && bets.length === 0 && recentBets.length === 0 && (
                  <EmptyBetSlip />
                )}
              </BetSlipCardWrapper>
            </Box>
          </Box>
          {tabValue < 2 ? (
            usingRecent && !reuseClicked ? (
              <Box className="bet-slip-footer">
                <CustomButton
                  buttonType="primary"
                  fullWidth
                  className="view-my-bets-btn"
                  onClick={() => {
                    dispatch(setIsChatBoxOpen(false));
                    dispatch(setOpenBetSlip(false));
                    navigateToPage('/sportsbook/myBets');
                  }}
                >
                  {t('betDetails.viewMyBets')}
                </CustomButton>
              </Box>
            ) : (
              <Box className="bet-slip-footer">
                {tabValue === 1 && bets.length > 0 ? <StackField /> : null}
                <Box className="bet-place-list-text-wrap">
                  <BetslipAmount />
                </Box>

                <PlaceBetBtn />
              </Box>
            )
          ) : null}
        </>
      ) : (
        <QuickBet />
      )}
      {/* {openBetslipSettings && <Settings />} */}
      {/* <Settings /> */}
    </>
  );
};

export default Betslip;
