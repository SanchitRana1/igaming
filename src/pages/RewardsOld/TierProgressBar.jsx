/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
import { Box, Tab, Tabs, Typography } from '@mui/material';
import React, { useState } from 'react';

const TierProgressBar = ({ transformedTiers, userTierInfo }) => {
  const userPoints = Number(userTierInfo?.rewardPoints);
  const [selectedTab, setSelectedTab] = useState(0);

  const handleChange = (event, newValue) => {
    setSelectedTab(newValue);
  };
  const getClass = (tier) => {
    const tierName = tier?.name?.toLowerCase()?.trim();
    let name = tierName;
    if (tierName?.includes('aether')) {
      name = 'aethor';
    }
    if (tierName?.includes('chair')) {
      name = 'chairman';
    }

    return tier?.startValue !== 1 && Number(tier?.startValue) <= userPoints
      ? `${name}-reward`
      : `tab-blur ${name}-reward`;
  };

  return (
    <>
      <style>
        {`
          .tab-blur {
            filter: blur(5px) !important;
          }
        `}
      </style>

      <Tabs
        value={selectedTab}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        aria-label="scrollable force tabs example"
      >
        {transformedTiers?.map((tier) => (
          <Tab
            key={tier?.name}
            className={`${getClass(tier)}`}
            icon={
              <Box className="img-box">
                <img src={tier?.tierImg} alt="Icon" />
              </Box>
            }
            iconPosition="start"
            label={<Typography variant="h6">{tier?.name}</Typography>}
          />
        ))}
      </Tabs>
    </>
  );
};
export default TierProgressBar;
