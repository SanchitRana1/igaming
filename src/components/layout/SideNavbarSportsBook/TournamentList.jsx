import React from 'react';
import { useSelector } from 'react-redux';
import { Avatar, List, ListItem, ListItemAvatar, ListItemButton, ListItemText, Skeleton } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { TournamentListWrapper, NoTournamentsText, SkeletonListItem } from './style';

const TournamentList = ({ tournaments }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { loading, selectedSportId, selectedTournaments } = useSelector((state) => state.sportsbook.tournament);

  const handleCheckboxChange = (tournament) => {
    if (location.pathname !== '/sportsbook') {
      navigate(isLiveMatches ? '/sportsbook/live' : '/sportsbook');
    }
    navigate(`/sportsbook/tournaments/${tournament?.tournamentId}`);
  };

  return (
    <TournamentListWrapper>
      <List>
        {!loading ? (
          tournaments?.length ? (
            tournaments?.map((tournament) => {
              const selectedTournament = selectedTournaments?.[`${tournament?.tournament_id}^${selectedSportId}`];
              const isLoading = !!selectedTournament?.loading;

              return (
                <ListItem key={tournament?.tournamentId}>
                  <ListItemButton
                    className={isLoading ? 'loading' : ''}
                    disabled={isLoading}
                    onClick={() => handleCheckboxChange(tournament)}
                  >
                    <ListItemAvatar>
                      <Avatar src="/assets/images/stock-images/country-flags/popular.png" alt="Flag" />
                    </ListItemAvatar>
                    <ListItemText primary={tournament?.tournamentName?.en} secondary={tournament?.count || ''} />
                  </ListItemButton>
                </ListItem>
              );
            })
          ) : (
            <NoTournamentsText>Leagues Not Found</NoTournamentsText>
          )
        ) : (
          [...Array(6).keys()].map((item) => (
            <SkeletonListItem key={item}>
              <ListItemButton disabled className="loading">
                <ListItemAvatar>
                  <Skeleton variant="circular" width={24} height={24} />
                </ListItemAvatar>
                <Skeleton width="80%" height={20} />
              </ListItemButton>
            </SkeletonListItem>
          ))
        )}
      </List>
    </TournamentListWrapper>
  );
};

export default TournamentList;
