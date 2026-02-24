import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButtonTabs from '../../../Common_UI/CustomButtonTabs/CustomButtonTabs';

const NavTabs = ({ value, handleTabChange, isLoggedIn, selectedTab }) => {
  const bets = useSelector(
    (state) => state.sportsbook.betslip.bets,
    (oldBets, newBets) => oldBets?.length === newBets.length
  );
  const { openBetsLoading } = useSelector((state) => state.sportsbook.myBets);
  const isSingleBet = bets.length < 2;
  const { t } = useTranslation();

  // useEffect(() => {
  //   if (selectedTab === 'betSlip') {
  //     const desired = isSingleBet ? 0 : 1;
  //     if (value !== desired) {
  //       handleTabChange('_', desired);
  //     }
  //   }
  // }, [bets.length, handleTabChange, isSingleBet, selectedTab, value]);

  useEffect(() => {
    if (selectedTab !== 'betSlip') return;

    if (bets.length < 2 && value !== 0) {
      handleTabChange('_', 0);
    }
  }, [bets.length, handleTabChange, selectedTab, value]);
  const tabs =
    selectedTab === 'betSlip'
      ? [
          { label: t('betsDetails.single'), value: 0 },
          // { label: 'Multi', value: 1, disabled: isSingleBet },
          ...(!isSingleBet ? [{ label: t('betsDetails.multi'), value: 1, disabled: isSingleBet }] : []),
        ]
      : selectedTab === 'myBets'
        ? [
            ...(isLoggedIn
              ? [
                  { label: t('active'), value: 2 },
                  { label: t('settled'), value: 3 },
                ]
              : []),
          ]
        : [];
  return (
    <CustomButtonTabs
      // tabs={[
      //   { label: 'Single', value: 0 },
      //   { label: 'Multi', value: 1, disabled: isSingleBet },
      //   ...(isLoggedIn ? [{ label: 'Open', value: 2, disabled: !isSingleBet }] : []),
      // ]}
      disabled={selectedTab === 'myBets' && openBetsLoading}
      tabs={tabs}
      defaultValue={value}
      onChange={handleTabChange}
      useButtonTabs
    />
  );
};

export default NavTabs;
