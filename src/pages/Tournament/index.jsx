/* eslint-disable no-nested-ternary */
/* eslint-disable no-unsafe-optional-chaining */
import React, { useState } from 'react';
import { Grid, useTheme, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import Button from 'components/molecules/Button/index';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import { useSelector, useDispatch } from 'react-redux';
import {
  getAllTournament,
  tournamentEnroll,
  getMyTournament,
} from 'redux-thunk/thunk/tournament.thunk';
import { momentConvertInTime } from 'helpers/moment.helpers';
import { STATUS } from 'helpers/toaster.helpers';
import Loader from '../../components/ui-kit/Loader/index';
import { StyledTournament } from './style';
import GameThumbnail from '../../assets/images/game-img.png';
import dateIcon from '../../assets/images/date-icon.svg';
import timeIcon from '../../assets/images/time-icon.svg';
import useTournaments from './hooks/useTournament';
import './tournaments.scss';
import '../Loyalty/loyaltybonus.scss';
import { setUserLoginPopup } from '../../redux-saga/redux/authentication/index';

const TOURNAMENT_STATUS = {
  active: 'Opt In',
  'in-active': 'In active',
  settled: 'Settled',
  cancelled: 'Cancelled',
};
const Tournaments = () => {
  const [activeTab, setActiveTab] = useState('all');
  // const [myActive, setMyActive] = useState('active');

  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const { user } = useSelector((state) => state.user);
  const defaultWalletId = user?.user?.wallets?.find(
    (data) => data?.isDefault === true
  )?.id;
  const { tournamentData, loading, navigate } = useTournaments();
  const { t } = useTranslation();
  const theme = useTheme();
  const dispatch = useDispatch();
  const handleTabClick = (tab) => {
    if (typeof tab === 'object') {
      // tabs = `${tab.join(',')}`;
      setActiveTab('previous');
    } else {
      setActiveTab(tab);
    }
  };
  const myTournamentClick = (tab) => {
    if (isLoggedIn) {
      setActiveTab(tab);
      dispatch(getMyTournament());
    }
  };
  const statusColors = {
    [STATUS.ACTIVE]: 'green',
    [STATUS.INACTIVE]: 'red',
    [STATUS.SETTLED]: 'blue',
    [STATUS.CANCELLED]: 'gray',
  };
  const getStatusColor = (status) => statusColors[status] || '';

  return (
    <div>
      {loading ? (
        <Grid style={{ display: 'flex', justifyContent: 'center' }}>
          <Loader top="60vh" />
        </Grid>
      ) : (
        <section
          className="wrapper-content view-all-bonuses"
          id={loading ? 'height-70vh' : ''}
        >
          <section className="tournament-banner">
            <Grid className="tournament-content">
              <Typography variant="h4">Step into the world of</Typography>
              <Typography variant="h2">Tournaments</Typography>
              <Typography variant="p">
                Dare to Play, Win Grandly and Embrace the Elite Expirience!
              </Typography>
            </Grid>
          </section>

          <Grid className="tournament-heading">
            <Typography variant="h4">
              {' '}
              <LocalBarIcon /> Tournaments
            </Typography>
            <Grid display="flex">
              <Grid className="tournament-btn-group">
                <Button
                  className={activeTab === 'all' ? 'active' : ''}
                  onClick={() => handleTabClick('all')}
                >
                  All
                </Button>
                <Button
                  className={activeTab === 'active' ? 'active' : ''}
                  onClick={() => handleTabClick('active')}
                >
                  Current
                </Button>
                <Button
                  className={activeTab === 'previous' ? 'active' : ''}
                  onClick={() =>
                    handleTabClick(['in-active', 'settled', 'cancelled'])
                  }
                >
                  Previous
                </Button>
                {isLoggedIn && (
                  <Button
                    className={activeTab === 'my-tournament' ? 'active' : ''}
                    onClick={() => myTournamentClick('my-tournament')}
                  >
                    My Tournament
                  </Button>
                )}
              </Grid>
            </Grid>
          </Grid>

          <Grid container>
            {tournamentData?.tournaments?.map((item) => (
              <Grid item xs={12} md={4}>
                <StyledTournament theme={theme}>
                  <Grid
                    className="tournament-card-wrap"
                  // onClick={()=>moreInfoFunc(item)}
                  >
                    {/* {' '}
								{item?.name.EN} */}
                    <Grid
                      className={`tournament-card  `}
                      onClick={() => {
                        navigate(`/tournament/${item?.id}`);
                        window?.scrollTo(0, 0);
                      }}
                    >
                      <Grid className="tournament-img">
                        {item?.image ? (
                          <img
                            alt="Game img"
                            src={item.image}
                            onError={(e) => {
                              e.target.src = GameThumbnail.src;
                            }}
                          />
                        ) : (
                          <img src={GameThumbnail} alt="Game img" />
                        )}
                        {item?.registrationEndDate && (
                          <Grid
                            className="tournament-date"
                            suppressHydrationWarning
                          >
                            {' '}
                            <Typography>
                              {' '}
                              {t('registrationCloseDate')}
                            </Typography>
                            <Typography className="tournament-date-right">
                              <img
                                src={dateIcon}
                                height={12}
                                width={12}
                                alt="Date"
                              />
                              {momentConvertInTime(
                                item?.registrationEndDate
                              ).slice(0, 6)}
                              <img
                                src={timeIcon}
                                height={12}
                                width={12}
                                alt="Time"
                              />
                              {momentConvertInTime(
                                item?.registrationEndDate
                              ).slice(6, 12)}
                            </Typography>
                          </Grid>
                        )}
                      </Grid>
                      <Grid className="tournament-details">
                        <Grid className="tournament-details-card">
                          <Typography variant="h5">
                            {item?.name.EN || item?.name.EN}
                          </Typography>
                          <Typography variant="h4">
                            {item?.entryFees ? item?.entryFees : '-'}
                          </Typography>
                        </Grid>
                        <Grid className="start-date-time-wrap">
                          <Grid
                            className="tournament-date"
                            suppressHydrationWarning
                          >
                            {' '}
                            <Typography> {t('start')}</Typography>
                            <Typography className="tournament-date-right">
                              <img
                                src={dateIcon}
                                height={12}
                                width={12}
                                alt="Date"
                              />
                              {momentConvertInTime(item?.startDate).slice(0, 6)}
                              <img
                                src={timeIcon}
                                height={12}
                                width={12}
                                alt="Time"
                              />
                              {momentConvertInTime(item?.startDate).slice(
                                6,
                                12
                              )}
                            </Typography>
                          </Grid>
                          <Grid
                            className="tournament-date"
                            suppressHydrationWarning
                          >
                            {' '}
                            <Typography> {t('end')}</Typography>
                            <Typography className="tournament-date-right">
                              <img
                                src={dateIcon}
                                height={12}
                                width={12}
                                alt="Date"
                              />
                              {momentConvertInTime(item?.endDate).slice(0, 6)}
                              <img
                                src={timeIcon}
                                height={12}
                                width={12}
                                alt="Time"
                              />
                              {momentConvertInTime(item?.endDate).slice(6, 12)}
                            </Typography>
                          </Grid>
                        </Grid>
                        <Grid display="flex" className="tournament-btn-wrap">
                          <Button
                            variant="contained"
                            className="btn btn-primary"
                            onClick={() => {
                              navigate(`/tournament/${item?.id}`);
                              window?.scrollTo(0, 0);
                            }}
                          >
                            Play Tournament
                          </Button>

                          {isLoggedIn ? (
                            <Button
                              variant="outlined"
                              className="btn btn-secondary"
                              disabled={
                                item?.userTournaments?.length > 0 ||
                                item?.status !== 'active' ||
                                new Date(item?.registrationEndDate).getTime() <=
                                new Date().getTime()
                              }
                              onClick={() =>
                                dispatch(
                                  tournamentEnroll({
                                    tournamentId: Number(item?.id),
                                    walletId: defaultWalletId,
                                  })
                                )
                              }
                            >
                              {item?.status === 'cancelled'
                                ? 'Cancelled'
                                : item?.userTournaments?.length > 0
                                  ? 'Opted'
                                  : TOURNAMENT_STATUS[item.status]}
                            </Button>
                          ) : (
                            <Button
                              variant="outlined"
                              className="btn btn-secondary"
                              onClick={() => dispatch(setUserLoginPopup(true))}
                            >
                              Login
                            </Button>
                          )}
                        </Grid>
                      </Grid>
                      <div
                        className="tournament-status"
                        style={{
                          backgroundColor: getStatusColor(item?.status),
                          borderRadius: '10px',
                          color: 'white',
                          top: '16px',
                          marginRight: '5px',
                        }}
                      >
                        {item?.status}
                      </div>
                    </Grid>
                  </Grid>

                  {/* {confirmation && (
						<ConfirmationDialogBox
							t={t}
							text={modelText}
							onConfirm={() => onConfirmationRegister(tournamentData)}
							isVisible={confirmation}
							handleClose={() => setConfirmation(false)}
							registerTournamentLoader={registerTournamentLoader}
						/>
					)} */}
                </StyledTournament>
              </Grid>
            ))}
          </Grid>
        </section>
      )}
    </div>
  );
};

export default Tournaments;
