/* eslint-disable react-refresh/only-export-components */
import React, { memo, useState } from 'react';
import {
  getFormattedOutcomes,
  // isAllOutcomesLocked
} from '../../../../helpers/sportsBookHelper';
// import { CaretDownIcon } from '../../../../assets/icons';
import Outcomes from './Outcomes';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';

const MarketAccordian = ({
  market,
  isLive,
  betStatus,
  isMarketActive,
  is2Column,
  marketName,
  specifier,
  index,
  providerMatchId,
}) => {
  // const isOutcomesLocked = isAllOutcomesLocked(market?.outcome);
  const formattedOutcomes = getFormattedOutcomes(market.outcome, is2Column, true, specifier);
  const panelId = `panel_SportsbookMarkets_${index}`;
  const [expandedPanels, setExpandedPanels] = useState([panelId]);
  const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

  const handleToggle = (id) => {
    setExpandedPanels((prev) => (prev.includes(id) ? prev.filter((panel) => panel !== id) : [...prev, id]));
  };
  if (!formattedOutcomes.length) {
    return null;
  }
  if (LockStatus) {
    return isMarketActive ? (
      <CustomAccordion
        key={panelId}
        panelId={panelId}
        expanded={expandedPanels.includes(panelId)}
        onChange={() => handleToggle(panelId)}
        titleText={marketName}
        accordionContent={
          <Outcomes
            isMarketActive={isMarketActive}
            market={market}
            outcomes={formattedOutcomes}
            is2Column={is2Column}
            marketName={marketName}
            isLive={isLive}
            betStatus={betStatus}
            providerMatchId={providerMatchId}
          />
        }
      />
    ) : null;
  }
  return (
    <CustomAccordion
      key={panelId}
      panelId={panelId}
      expanded={expandedPanels.includes(panelId)}
      onChange={() => handleToggle(panelId)}
      titleText={marketName}
      accordionContent={
        <Outcomes
          isMarketActive={isMarketActive}
          market={market}
          outcomes={formattedOutcomes}
          is2Column={is2Column}
          marketName={marketName}
          isLive={isLive}
          betStatus={betStatus}
        />
      }
    />
  );
};

export default memo(MarketAccordian);
