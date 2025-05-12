import React, { useEffect, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, IconButton, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import BetsTableSection from '../../../components/Common_Sections/BetsTableSection';
import Matches from './Matches';
import { getSportsEventStart, getTournamentEventStart } from '../../../redux-saga/sportsbook/sport/sport.redux';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';

const SportEvent = () => {
  const dispatch = useDispatch();
  const { sportId, tournamentId } = useParams();
  const { sportsEvents, isSportEventLoading, selectedSport, sports } = useSelector((state) => state.sportsbook.sport);

  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const filterList = useMemo(
    () => [
      { id: 1, name: 'Live & Upcoming' },
      { id: 2, name: 'Outrights' },
      { id: 3, name: 'Live' },
      { id: 4, name: 'Finished' },
    ],
    []
  );
  const sportInfo = sports.find((sport) => sport.sportId === String(selectedSport));
  const tournamentInfo = tournamentId && sportsEvents?.[0]?.Tournaments?.[0]?.tournamentName[i18n.language];
  useEffect(() => {
    if (tournamentId) {
      dispatch(getTournamentEventStart({ tournamentId }));
    } else if (sportId) {
      dispatch(getSportsEventStart({ sportId }));
    }
  }, [dispatch, sportId, tournamentId]);

  const handleTournaments = (id) => {
    dispatch(getTournamentEventStart({ tournamentId: id }));
  };

  const linkGamesTab = useMemo(
    () =>
      filterList.map((info) => ({
        label: info?.name?.[i18n.language] || info.name || '',
        value: info.id,
      })),
    [filterList, i18n.language]
  );
  const linkGamesTabPanel = useMemo(
    () =>
      filterList.map((cat) => ({
        value: cat.id,
        content:
          sportsEvents &&
          sportsEvents.length > 0 &&
          sportsEvents.map((event, idx) => (
            <Matches
              key={event.id || idx}
              matches={event}
              loading={isSportEventLoading}
              handleTournaments={handleTournaments}
            />
          )),
      })),
    [filterList, sportsEvents, isSportEventLoading]
  );

  const handleCategoryChange = useCallback((val) => {
    console.log('Tab Changed:', val);
  }, []);

  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-markets-odds-section">
        <Box className="sportsbook-markets-odds-wrap">
          <Box className="sportsbook-markets-odds-box">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton onClick={() => navigate(-1)} size="small" sx={{ fontWeight: 'Bold' }}>
                Back
              </IconButton>
              <Typography variant="h9">{sportInfo?.sportName[[i18n.language]]}</Typography>
              {tournamentId && <Typography variant="h9">{tournamentInfo}</Typography>}
            </Box>
            <CustomTabs
              tabs={linkGamesTab}
              tabPanels={linkGamesTabPanel}
              defaultValue={linkGamesTab[0]?.value}
              onChange={handleCategoryChange}
              useButtonTabs
              loading={isSportEventLoading}
            />
          </Box>
        </Box>
      </Box>
      <BetsTableSection />
    </SportsbookOddsWrapper>
  );
};

export default SportEvent;
