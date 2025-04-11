import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Skeleton,
  Typography,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { SportsFilterListWrapper } from './style';
import CustomTextField from '../../Common_UI/CustomTextField/CustomTextField';
import {
  closeEventsSocket,
  getMatchesStart,
  removeTournamentMatches,
} from '../../../redux-saga/sportsbook/matches/matches.redux';
import {
  selectRemoveTournaments,
  setTournamentSelected,
} from '../../../redux-saga/sportsbook/tournament/tournament.redux';

const TournamentList = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { loading, tournaments, selectedSportId, selectedTournaments } = useSelector(
    (state) => state.sportsbook.tournament
  );
  const handleCheckboxChange = (e, tournament) => {
    if (location.pathname !== '/sportsbook') {
      navigate(isLiveMatches ? '/sportsbook/live' : '/sportsbook');
    }
    const tournamentObj = {
      tournamentId: tournament?.tournament_id,
      count: tournament?.count,
      tournamentName: tournament?.tournament_name,
      selectedSportId,
      loading: true,
      isLive: isLiveMatches,
      page: 1,
    };
    if (e.target.checked) {
      dispatch(setTournamentSelected(true));
      dispatch(getMatchesStart(tournamentObj));
    } else {
      dispatch(removeTournamentMatches({ tournamentId: tournament?.tournament_id }));
      dispatch(closeEventsSocket({ tournamentId: tournament?.tournament_id, isLive: isLiveMatches }));
    }
    dispatch(selectRemoveTournaments({ tournament: tournamentObj, removeTournament: !e.target.checked }));
  };

  return (
    <SportsFilterListWrapper>
      <Typography variant="subtitle1" className="heading-text">
        Leagues
      </Typography>
      <List>
        {!loading ? (
          tournaments.length ? (
            tournaments.map((tournament) => {
              const selectedTournament = selectedTournaments?.[`${tournament?.tournament_id}^${selectedSportId}`];
              const isSelected = selectedTournament ? !selectedTournament?.loading : false;

              return (
                <ListItem
                  key={tournament?.tournament_id}
                  secondaryAction={
                    <CustomTextField
                      disabled={!!selectedTournament?.loading}
                      inputType="checkboxField"
                      checked={isSelected}
                      onChange={(e) => handleCheckboxChange(e, tournament)}
                      edge="end"
                    />
                  }
                >
                  <ListItemButton
                    disabled={!!selectedTournament?.loading}
                    onClick={() => handleCheckboxChange({ target: { checked: !isSelected } }, tournament)}
                  >
                    <ListItemAvatar>
                      <Avatar src="/assets/images/stock-images/country-flags/popular.png" alt="Icon" />
                    </ListItemAvatar>
                    <ListItemText
                      className="nav-link"
                      primary={tournament?.tournament_name?.en}
                      secondary={tournament?.count || ''}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })
          ) : (
            <Typography textAlign="center" variant="body2">
              Leagues Not Found
            </Typography>
          )
        ) : (
          [...Array(6).keys()].map((item) => (
            <ListItem key={item}>
              <ListItemButton>
                <ListItemAvatar>
                  <Skeleton variant="circular" width="1rem" height="1rem" />
                </ListItemAvatar>
                <Skeleton width="100%" />
              </ListItemButton>
            </ListItem>
          ))
        )}
      </List>
    </SportsFilterListWrapper>
  );
};

export default TournamentList;
