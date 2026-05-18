import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  closeEventsSocket,
  getTopSportMatchesStart,
  preMatchesTabChangeLoadingStart,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import DiamondIcon from '../../../../assets/icons/Diamond';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import GridThreeIcon from '../../../../assets/icons/Grid-Three';
import GridSingleIcon from '../../../../assets/icons/Grid-Single';
import { setGridView, setSelectMarketView } from '../../../../redux-saga/sportsbook/setting/setting.redux';
import PopularFilter from '../../../../components/Common_Sections/GamesFilterSection/components/PopularFilter';
import config from '../../../../config/app.config';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
// import PopularFilter from '../../../../components/Common_Sections/GamesFilterSection/components/PopularFilter';

const Prematches = ({
  matchesRef,
  // searchText
}) => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const { sportId } = useParams();
  const [selectedSport, setSelectedSport] = useState(null);
  const [uniqueMarkets, setUniqueMarkets] = useState([{ value: null, title: 'All' }]);
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { topSportMatches, topSportMatchesLoading, preMatchesTabChangeLoading, currentPage, totalPage } = useSelector(
    (state) => state.sportsbook.matches
  );
  const { allSports } = useSelector((state) => state.sportsbook.sport);
  const filterAllSports = allSports.filter((sport) => sport.starting_soon_match_count > 0);
  const gridView = useSelector((state) => state.sportsbook.setting.gridView);
  const selectedMarketView = useSelector((state) => state.sportsbook.setting.selectedMarketView);

  // const uniqueMarketMap = new Map();

  // topSportMatches?.forEach((event) => {
  //   event?.matches?.forEach((match) => {
  //     match?.matchMarkets?.forEach((info) => {
  //       const name = info?.matchMarket?.marketName?.en;
  //       const id = info?.matchMarket?.marketId;

  //       if (name && !uniqueMarketMap.has(name)) {
  //         uniqueMarketMap.set(name, {
  //           value: id,
  //           title: name,
  //         });
  //       }
  //     });
  //   });
  // });

  // const uniqueMarkets = [{ value: null, title: 'All' }, ...Array.from(uniqueMarketMap.values())];

  useEffect(() => {
    if (!topSportMatches) return;

    const uniqueMarketMap = new Map();

    topSportMatches.forEach((event) => {
      event?.matches?.forEach((match) => {
        match?.matchMarkets?.forEach((info) => {
          const name = info?.matchMarket?.marketName?.en;
          const id = info?.matchMarket?.marketId;

          if (name && !uniqueMarketMap.has(name)) {
            uniqueMarketMap.set(name, {
              value: id,
              title: name,
            });
          }
        });
      });
    });

    setUniqueMarkets([{ value: null, title: 'All' }, ...Array.from(uniqueMarketMap.values())]);
  }, [topSportMatches]);

  // const getFilteredMatches = () => {
  //   if (!selectedMarketView) return topSportMatches;

  //   return topSportMatches
  //     ?.map((event) => {
  //       const filteredMatches = event?.matches
  //         ?.map((match) => {
  //           const filteredMarkets = match?.matchMarkets?.filter(
  //             (info) => info?.matchMarket?.marketId === selectedMarketView
  //           );

  //           return filteredMarkets?.length ? { ...match, matchMarkets: filteredMarkets } : null;
  //         })
  //         .filter(Boolean);

  //       return filteredMatches?.length ? { ...event, matches: filteredMatches } : null;
  //     })
  //     .filter(Boolean);
  // };

  // const filteredSportMatches = useMemo(getFilteredMatches, [topSportMatches, selectedMarketView]);
  // const totalPages = Math.ceil((totalPage || 0) / 3);
  const handleGridView = (viewType) => {
    dispatch(setGridView(viewType));
  };
  const handleSelectMarketView = (marketId) => {
    dispatch(setSelectMarketView(marketId));
  };
  useEffect(() => {
    if (filterAllSports.length && !selectedSport) {
      setSelectedSport(filterAllSports[0].sportId);
    }
  }, [filterAllSports, selectedSport]);

  useEffect(() => {
    if (selectedSport || selectedMarketView) {
      dispatch(
        getTopSportMatchesStart({
          isLive: false,
          sportId: selectedSport,
          page: 1,
          marketId: selectedMarketView,
          // search: searchText,
        })
      );

      if (matchesRef) {
        matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    }

    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [
    selectedSport,
    selectedMarketView,
    // , searchText
  ]);

  const handleSportOnChange = (index, value) => {
    dispatch(preMatchesTabChangeLoadingStart());
    setSelectedSport(value);
  };

  const handleViewAllPage = () => {
    if (selectedMarketView) {
      dispatch(
        getTopSportMatchesStart({
          isLive: false,
          sportId: selectedSport,
          page: currentPage + 1,
          marketId: selectedMarketView,
        })
      );
    } else dispatch(getTopSportMatchesStart({ isLive: false, sportId: selectedSport, page: currentPage + 1 }));
  };

  const linkGamesTab = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        label: cat?.sportName?.[i18n.language] || cat?.sportName?.en,
        value: cat?.sportId,
        icon: cat?.iconUrl ? <img src={cat?.iconUrl} alt="sport icon" /> : <DotCircleIcon />,
        count: cat?.starting_soon_match_count,
      })),
    [filterAllSports, i18n.language]
  );
  // const linkGamesTabPanel = useMemo(
  //   () =>
  //     filterAllSports.map((cat) => ({
  //       content: <Matches matches={topSportMatches} loading={topSportMatchesLoading} isLive={false} />,
  //       value: cat.sportId,
  //     })),
  //   [filterAllSports, topSportMatches, topSportMatchesLoading]
  // );
  const linkGamesTabPanel = useMemo(() => {
    const normalizeMarkets = (markets) => (Array.isArray(markets) ? markets : [markets]);

    return filterAllSports.map((cat) => {
      const filteredMatches = topSportMatches
        ?.map((sport) => {
          const isSoccer = sport?.Sport?.sportName?.en === 'Soccer';

          const rawMarkets = isSoccer ? config?.MARKETS?.soccerMarkets : config?.MARKETS?.otherMarkets;

          const relevantMarkets = normalizeMarkets(rawMarkets).map((m) => String(m).trim().toLowerCase());
          const matches = sport?.matches
            ?.map((match) => {
              if (gridView) {
                return { ...match, matchMarkets: match?.matchMarkets };
              }

              if (selectedMarketView) {
                return { ...match, matchMarkets: match?.matchMarkets };
              }
              const filteredMarkets = match?.matchMarkets?.filter((m) => {
                const marketName = String(m?.matchMarket?.marketName?.en || '')
                  .trim()
                  .toLowerCase();

                return relevantMarkets.some((market) => marketName.includes(market));
              });

              return filteredMarkets?.length
                ? { ...match, matchMarkets: filteredMarkets }
                : { ...match, matchMarkets: match?.matchMarkets };
            })
            .filter(Boolean);

          return matches?.length ? { ...sport, matches } : null;
        })
        .filter(Boolean);

      return {
        content: <Matches matches={filteredMatches} loading={topSportMatchesLoading} isLive={false} />,
        value: cat.sportId,
      };
    });
  }, [filterAllSports, topSportMatches, topSportMatchesLoading, gridView, selectedMarketView]);

  return (
    filterAllSports.length > 0 && (
      <>
        <Box className="heading-wrap">
          <Box className="heading-text-box">
            <Box className="icon-box">
              <DiamondIcon />
            </Box>
            <Typography variant="h2" className="heading-text">
              {t('preMatches')}
            </Typography>
          </Box>
          <Box className="heading-btn-box">
            <CustomButtonIcon buttonType="tertiary" onClick={() => handleGridView(!gridView)}>
              {gridView ? <GridSingleIcon /> : <GridThreeIcon />}
            </CustomButtonIcon>
            <PopularFilter
              menuItems={uniqueMarkets}
              labelText=""
              onSelect={handleSelectMarketView}
              buttonContent="All"
            />

            {/* <CustomButtonIcon buttonType="tertiary" onClick={() => handleGridView(false)}>
              <GridSingleIcon />
            </CustomButtonIcon> */}
            {/* <CustomButtonIcon buttonType="tertiary">
              <PopularFilter menuItems={uniqueMarkets} labelText='' onSelect={handleSelectMarketView} />
            </CustomButtonIcon> */}
          </Box>
        </Box>

        <Box className="games-categories-tabs-wrap">
          <CustomTabs
            tabs={linkGamesTab}
            tabPanels={linkGamesTabPanel}
            defaultValue={selectedSport}
            value={selectedSport} // make it a controlled tab
            onChange={handleSportOnChange}
            useButtonTabs
            loading={topSportMatchesLoading}
            iconPosition="top"
          />
        </Box>

        {!sportId && (
          <Box className="load-more-btn-box">
            {!topSportMatchesLoading && !preMatchesTabChangeLoading ? (
              currentPage < totalPage ? (
                <CustomButton buttonType="tertiary" onClick={handleViewAllPage} disabled={currentPage >= totalPage}>
                  {t('loadMore')}
                </CustomButton>
              ) : null
            ) : (
              <ThreeDotLoader />
            )}
          </Box>
        )}
      </>
    )
  );
};

export default Prematches;
