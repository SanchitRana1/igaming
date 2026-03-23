/* eslint-disable no-unused-vars */
// import { useTranslation } from "react-i18next";
import { useSelector } from 'react-redux';
// import { useEffect } from "react";
import { Box } from '@mui/material';
// import { closeEventsSocket, getSearchedMatchesStart } from "../../../../../redux-saga/sportsbook/matches/matches.redux";
import { useMemo } from 'react';
import i18n from '../../../../../translation';
// import LobbyTabContent from "../../components/GamesTabContent/LobbyTabContent";
import MatchContent from '../components/MatchContent';
import SportsbookOddsWrapper from '../../../../../components/Common_Sections/SportsbookOddsSection/style';

const usePopperSearchContent = ({ searchText }) => {
  const { searchedMatches, searchedMatchesLoading, searchedLiveMatches } = useSelector(
    (state) => state.sportsbook.matches
  );
  // const dispatch = useDispatch();
  // const { t } = useTranslation();

  // const groupedSportsArray = useMemo(() => {
  //   if (!searchedMatches && !searchedLiveMatches) return [];

  //   const sportsMap = {};

  //   searchedMatches.forEach((item) => {
  //     const sportId = item.sportId;

  //     if (!sportsMap[sportId]) {
  //       sportsMap[sportId] = {
  //         sportId: item.sportId,
  //         Sport: item.Sport,
  //         tournaments: []
  //       };
  //     }

  //     sportsMap[sportId].tournaments.push({
  //       tournamentId: item.tournamentId,
  //       tournamentName: item.tournamentName,
  //       Country: item.Country,
  //       matches: item.matches || []
  //     });
  //   });

  //   return Object.values(sportsMap);
  // }, [searchedMatches]);
  const groupedSportsArray = useMemo(() => {
    const allMatches = [...(searchedLiveMatches || []), ...(searchedMatches || [])];

    if (!allMatches.length) return [];

    const sportsMap = {};

    allMatches.forEach((item) => {
      const sportId = item.sportId;

      if (!sportsMap[sportId]) {
        sportsMap[sportId] = {
          sportId: item.sportId,
          Sport: item.Sport,
          tournaments: [],
        };
      }

      // Check if tournament already exists
      const existingTournament = sportsMap[sportId].tournaments.find((t) => t.tournamentId === item.tournamentId);

      if (existingTournament) {
        existingTournament.matches = [...existingTournament.matches, ...(item.matches || [])];
      } else {
        sportsMap[sportId].tournaments.push({
          tournamentId: item.tournamentId,
          tournamentName: item.tournamentName,
          Country: item.Country,
          matches: item.matches || [],
        });
      }
    });

    return Object.values(sportsMap);
  }, [searchedMatches, searchedLiveMatches]);

  const sportsTabs = groupedSportsArray?.map((item, index) => ({
    label: item?.Sport?.sportName?.[i18n.language] || item?.Sport?.sportName?.en,
    value: index,
    sportId: item?.sportId,
  }));

  // useEffect(() => {
  //   if (searchText) {
  //     dispatch(getSearchedMatchesStart({ search: searchText })
  //     );
  //   }
  //   return () => {
  //     dispatch(closeEventsSocket({ topMatches: true }));
  //   };
  // }, [searchText]);

  const tabPanels = groupedSportsArray?.map((sportData, index) => ({
    value: index,
    content: (
      <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
        <Box className="sportsbook-odds-section">
          <Box className="sportsbook-odds-wrap">
            <Box className="sportsbook-odds-box">
              {sportData.tournaments.map((tournament) =>
                tournament.matches.map((currMatch) => {
                  const matchInfo = {
                    tournamentName: tournament.tournamentName?.[i18n.language] || tournament.tournamentName?.en,

                    tournamentId: tournament.tournamentId,

                    sportName: sportData.Sport?.sportName?.[i18n.language] || sportData.Sport?.sportName?.en,

                    sportId: sportData.sportId,

                    countryName:
                      tournament.Country?.countryName?.[i18n.language] || tournament.Country?.countryName?.en,

                    countryId: tournament.Country?.countryId,
                  };

                  return <MatchContent key={currMatch.matchId} match={currMatch} matchInfo={matchInfo} />;
                })
              )}
            </Box>
          </Box>
        </Box>
      </SportsbookOddsWrapper>
    ),
  }));
  return { searchedMatches, searchedMatchesLoading, sportsTabs, tabPanels };
};

export default usePopperSearchContent;
