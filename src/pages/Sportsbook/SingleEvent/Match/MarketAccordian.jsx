/* eslint-disable react-refresh/only-export-components */
import React, { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  getFormattedOutcomes,
  // isAllOutcomesLocked
} from '../../../../helpers/sportsBookHelper';
// import { CaretDownIcon } from '../../../../assets/icons';
import Outcomes from './Outcomes';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import {
  hasScoreMarkets,
  hasSelectMarkets,
  hasWinningMarginMarkets,
  notPlayerPropTotal,
  notTotalmarkets,
} from '../../shared/sportsConfig';

const MarketAccordian = ({
  market,
  isLive,
  betStatus,
  isMarketActive,
  is2Column,
  marketName,
  rawMarketName,
  matches,
  specifier,
  index,
  providerMatchId,
  isSameGameMulti,
  sameGameSelections,
  onSameGameToggle,
  isCbOddsLoading,
  availableSelectionMap,
  isOutright,
  isFirstMarket,
}) => {
  const { t } = useTranslation();
  // const isOutcomesLocked = isAllOutcomesLocked(market?.outcome);
  const formattedOutcomes = getFormattedOutcomes(market.outcome, is2Column, true, specifier);
  const panelId = `panel_SportsbookMarkets_${index}`;
  // For outrights: only the first market is expanded by default; the rest start collapsed
  const defaultExpanded = isOutright ? (isFirstMarket ? [panelId] : []) : [panelId];
  const [expandedPanels, setExpandedPanels] = useState(defaultExpanded);
  const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';
  const [gridView, setGridView] = React.useState(true);
  const [sliderView, setSliderView] = React.useState(true);
  const [selectView, setSelectView] = React.useState(true);

  const arrSpecifier = typeof specifier === 'string' ? JSON.parse(specifier || '[]') : specifier || [];

  const isNotPlayerPropTotal = !notPlayerPropTotal?.some(
    (item) => marketName.includes(item) || rawMarketName.en.includes(item)
  );
  const hasTotal =
    ((!notTotalmarkets.includes(marketName) || !notTotalmarkets.includes(rawMarketName.en)) &&
      isNotPlayerPropTotal &&
      arrSpecifier?.some((item) => item.name === 'total' || item.name === 'hcp')) ||
    false;
  const hasScore = hasScoreMarkets.includes(marketName) || hasScoreMarkets.includes(rawMarketName.en) || false;
  // const hasScore = hasScoreMarkets.includes(rawMarketName.en) || false;

  const hasSelect = hasSelectMarkets.includes(marketName) || hasSelectMarkets.includes(rawMarketName.en) || false;
  const hasWinningMargin =
    hasWinningMarginMarkets.includes(marketName) || hasWinningMarginMarkets.includes(rawMarketName.en) || false;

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
            {(hasTotal || hasWinningMargin) && (
              <>
                <CustomButton
                  buttonType="textButton"
                  className={gridView ? 'toggle-active' : 'toggle-inactive'}
                  onClick={(e) => {
                    e.stopPropagation();
                    setGridView(true);
                  }}
                >
                  {t('table')}
                </CustomButton>
                <CustomButton
                  buttonType="textButton"
                  className={!gridView ? 'toggle-active' : 'toggle-inactive'}
                  onClick={(e) => {
                    e.stopPropagation();
                    setGridView(false);
                  }}
                >
                  {t('all')}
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
                  {t('slider')}
                </CustomButton>

                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSliderView(false);
                  }}
                >
                  {t('all')}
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
                  {t('select')}
                </CustomButton>
                <CustomButton
                  buttonType="textButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectView(false);
                  }}
                >
                  {t('all')}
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
            rawMarketName={rawMarketName}
            matches={matches}
            isLive={isLive}
            betStatus={betStatus}
            providerMatchId={providerMatchId}
            gridView={gridView && (hasTotal || hasWinningMargin)}
            sliderView={sliderView && hasScore}
            selectView={selectView && hasSelect}
            hasScore={hasScore}
            hasTotal={hasTotal}
            hasSelect={hasSelect}
            hasWinningMargin={hasWinningMargin}
            isSameGameMulti={isSameGameMulti}
            sameGameSelections={sameGameSelections}
            onSameGameToggle={onSameGameToggle}
            isCbOddsLoading={isCbOddsLoading}
            availableSelectionMap={availableSelectionMap}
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
          rawMarketName={rawMarketName}
          matches={matches}
          isLive={isLive}
          betStatus={betStatus}
          gridView={gridView}
          sliderView={sliderView}
          selectView={selectView}
          isSameGameMulti={isSameGameMulti}
          sameGameSelections={sameGameSelections}
          onSameGameToggle={onSameGameToggle}
          isCbOddsLoading={isCbOddsLoading}
          availableSelectionMap={availableSelectionMap}
        />
      }
    />
  );
};

export default memo(MarketAccordian);
