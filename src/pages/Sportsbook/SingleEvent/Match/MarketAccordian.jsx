/* eslint-disable react-refresh/only-export-components */
import React, { memo, useState } from 'react';
import {
  getFormattedOutcomes,
  // isAllOutcomesLocked
} from '../../../../helpers/sportsBookHelper';
// import { CaretDownIcon } from '../../../../assets/icons';
import Outcomes from './Outcomes';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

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
  const [gridView, setGridView] = React.useState(false);
  const [sliderView, setSliderView] = React.useState(false);
  const [selectView, setSelectView] = React.useState(false);
  const arrSpecifier = typeof specifier === 'string' ? JSON.parse(specifier || '[]') : specifier || [];

  const hasTotal = arrSpecifier?.some((item) => item.name === 'total' || item.name === 'hcp') || false;
  const hasScore =
    ['1st half - correct score', 'Correct score', '2nd half - correct score'].includes(marketName) || false;
  const hasSelect = ['Halftime/fulltime', 'Halftime/fulltime correct score'].includes(marketName) || false;

  const handleToggle = (id) => {
    setExpandedPanels((prev) => (prev.includes(id) ? prev.filter((panel) => panel !== id) : [...prev, id]));
  };
  if (!formattedOutcomes.length) {
    return null;
  }
  if (LockStatus) {
    return (
      <CustomAccordion
        key={panelId}
        panelId={panelId}
        expanded={expandedPanels.includes(panelId)}
        onChange={() => handleToggle(panelId)}
        titleText={marketName}
        tableContent={
          <>
            {hasTotal && (
              <>
                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setGridView(true);
                  }}
                >
                  Table
                </CustomButton>
                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setGridView(false);
                  }}
                >
                  All
                </CustomButton>
                <ChevronDownIcon />
              </>
            )}
            {hasScore ? (
              <>
                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSliderView(true);
                  }}
                >
                  Slider
                </CustomButton>

                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSliderView(false);
                  }}
                >
                  All
                </CustomButton>
                <ChevronDownIcon />
              </>
            ) : null}
            {hasSelect ? (
              <>
                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectView(true);
                  }}
                >
                  Select
                </CustomButton>
                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectView(false);
                  }}
                >
                  All
                </CustomButton>
                <ChevronDownIcon />
              </>
            ) : null}
          </>
        }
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
            gridView={gridView}
            sliderView={sliderView}
            selectView={selectView}
          />
        }
      />
    );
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
          gridView={gridView}
          sliderView={sliderView}
          selectView={selectView}
        />
      }
    />
  );
};

export default memo(MarketAccordian);
