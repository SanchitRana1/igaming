/* eslint-disable no-unused-vars */
// import { useTranslation } from "react-i18next";
import { useSelector } from 'react-redux';
// import { useEffect } from "react";
import { Badge, Box } from '@mui/material';
// import { closeEventsSocket, getSearchedMatchesStart } from "../../../../../redux-saga/sportsbook/matches/matches.redux";
import { useMemo } from 'react';
import i18n from '../../../../../translation';
// import LobbyTabContent from "../../components/GamesTabContent/LobbyTabContent";
import MatchContent from '../components/MatchContent';
import SportsbookOddsWrapper from '../../../../../components/Common_Sections/SportsbookOddsSection/style';
import { groupAndSortMatches } from '../../../../../helpers/sportsBookHelper';

const usePopperSearchContent = ({ searchText }) => {
  const { searchedMatches, searchedMatchesLoading } = useSelector((state) => state.sportsbook.matches);
  const groupedSportsArray = useMemo(() => groupAndSortMatches(searchedMatches), [searchedMatches]);

  // const sportsTabs = groupedSportsArray?.map((item, index) => ({
  //   label: item?.Sport?.sportName?.[i18n.language] || item?.Sport?.sportName?.en,
  //   value: index,
  //   sportId: item?.sportId,
  // }));
  const sportsTabs = groupedSportsArray?.map((item, index) => {
    const matchCount = item?.matches?.length;
    return {
      label: (
        <>
          {item?.Sport?.sportName?.[i18n.language] || item?.Sport?.sportName?.en}
          <Badge
            badgeContent={matchCount}
            sx={{
              mx: 1,
              '& .MuiBadge-badge': {
                backgroundColor: (theme) => theme.palette.white.main,
                color: (theme) => theme.palette.black.main,
                fontSize: 14,
                fontWeight: 500,
              },
            }}
          />
        </>
      ),
      value: index,
      sportId: item?.sportId,
    };
  });

  const tabPanels = groupedSportsArray?.map((sportData, index) => ({
    value: index,
    content: (
      <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
        <Box className="sportsbook-odds-section">
          <Box className="sportsbook-odds-wrap">
            <Box className="sportsbook-odds-box">
              {sportData?.matches?.map((currMatch) => {
                const matchInfo = {
                  tournamentName: currMatch?.tournamentName?.[i18n.language] || currMatch.tournamentName?.en,

                  tournamentId: currMatch?.tournamentId,

                  sportName: sportData?.Sport?.sportName?.[i18n.language] || sportData.Sport?.sportName?.en,

                  sportId: sportData?.sportId,

                  countryName: currMatch?.country?.countryName?.[i18n.language] || currMatch.country?.countryName?.en,

                  countryId: currMatch?.country?.countryId,
                };

                return <MatchContent key={currMatch.matchId} match={currMatch} matchInfo={matchInfo} />;
              })}
            </Box>
          </Box>
        </Box>
      </SportsbookOddsWrapper>
    ),
  }));
  return { searchedMatches, searchedMatchesLoading, sportsTabs, tabPanels };
};

export default usePopperSearchContent;
