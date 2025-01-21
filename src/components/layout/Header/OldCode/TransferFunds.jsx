/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable consistent-return */
import { Tab, Tabs } from '@mui/material';
import React, { useState, useRef, useEffect } from 'react';
import { FundWrapper } from './style';
import Deposit from './Payments/Deposit';
import Withdraw from './Payments/Withdraw';

const TransferFunds = () => {
  const [tabValue, setTabValue] = useState(0);
  const tabsRef = useRef(null);

  const handleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  useEffect(() => {
    const handleScrollButtonClick = () => {
      // console.log('Scroll button clicked');
      setTabValue((prevValue) => (prevValue === 0 ? 1 : 0));
    };

    // Delay attachment to ensure elements are rendered
    const attachEventListeners = () => {
      const tabsContainer = tabsRef.current;
      if (tabsContainer) {
        const scrollButtons = tabsContainer.querySelectorAll('.MuiTabScrollButton-root');
        // console.log('Scroll buttons:', scrollButtons);

        if (scrollButtons.length === 2) {
          scrollButtons[0].addEventListener('click', handleScrollButtonClick);
          scrollButtons[1].addEventListener('click', handleScrollButtonClick);
          // console.log('Event listeners attached');
        }

        return () => {
          if (scrollButtons.length === 2) {
            scrollButtons[0].removeEventListener('click', handleScrollButtonClick);
            scrollButtons[1].removeEventListener('click', handleScrollButtonClick);
            // console.log('Event listeners removed');
          }
        };
      }
    };

    const timeoutId = setTimeout(attachEventListeners, 500); // Adjust delay as needed

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <FundWrapper>
      <Tabs
        ref={tabsRef}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        className="fund-transfer-tabs"
        value={tabValue}
        onChange={handleChange}
      >
        <Tab label="Deposit" />
        <Tab label="Withdraw" />
      </Tabs>
      {tabValue === 0 ? <Deposit /> : <Withdraw />}
    </FundWrapper>
  );
};

export default TransferFunds;
