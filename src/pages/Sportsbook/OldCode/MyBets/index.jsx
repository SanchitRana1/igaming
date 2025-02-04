import React, { useEffect, useRef } from 'react';
import { Box, SvgIcon, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import MyBetsNavbar from './MyBetsNavbar';
import { MyBetsWrapper } from './style';
import { TicketIcon } from '../../../assets/icons';
import { getMyBetsStart } from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import Transactions from './Transactions';
import { MY_BETS_TRANSACTION_LIMIT } from '../../../constants';

const MyBets = () => {
  const dispatch = useDispatch();
  const loaderRef = useRef();

  useEffect(() => {
    dispatch(getMyBetsStart({ page: 1, limit: MY_BETS_TRANSACTION_LIMIT }));
  }, [ dispatch ]);

  return (
    <MyBetsWrapper>
      <Box ref={loaderRef} className="heading-box">
        <SvgIcon component="div">
          <TicketIcon />
        </SvgIcon>
        <Typography variant="h2">My Bets</Typography>
      </Box>
      <MyBetsNavbar dispatch={dispatch} />
      {/* <Box className="mybets-table-wrap">
        <CustomTableWrapper component={Paper}>
          <Transactions />
        </CustomTableWrapper>
      </Box> */}
      <Box className="mybets-cards-wrap">
        {/* <Grid container spacing={1}> */}
        <Transactions loaderRef={loaderRef} />
        {/* </Grid> */}
      </Box>
      {/* <Box className="mybets-cards-wrap">
        <Grid container spacing={1}>
          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text live-status">
                    Live
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Q4 3:42
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Total Odds Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
                <CustomSecondaryButton className="cashout-btn">CASHOUT $85.34</CustomSecondaryButton>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text loss-status">
                    Loss
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Final
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text win-status">
                    Win
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Q4 3:42
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text loss-status">
                    Loss
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <List className="bets-details-list">
                    <ListItem>
                      <ListItemText
                        primary={
                          <Typography>
                            Dallas Mavericks -3.5 <span>(-120)</span>
                          </Typography>
                        }
                        secondary={
                          <>
                            <SvgIcon component="div" className="icon-box">
                              <CheckOnlyIcon className="win-status" />
                            </SvgIcon>
                            <Typography variant="h6" className="status-text win-status">
                              Win
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary={
                          <Typography>
                            Dallas @ Minn O210.5 <span>(+110)</span>
                          </Typography>
                        }
                        secondary={
                          <>
                            <SvgIcon component="div" className="icon-box">
                              <CheckOnlyIcon className="win-status" />
                            </SvgIcon>
                            <Typography variant="h6" className="status-text win-status">
                              Win
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary={
                          <Typography>
                            Indiana Pacers ML <span>(-150)</span>
                          </Typography>
                        }
                        secondary={
                          <>
                            <SvgIcon component="div" className="icon-box">
                              <CloseXIcon className="loss-status" />
                            </SvgIcon>
                            <Typography variant="h6" className="status-text loss-status">
                              Loss
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                  </List>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text cashed-out-status">
                    Cashed Out
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Q4 3:42
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text refunded-status">
                    Refunded
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Q4 3:42
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text cancelled-status">
                    Cancelled
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Q4 3:42
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xxxl={3} xxl={4} xl={4} lg={4} xm={6} md={6} sm={12} xs={12}>
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      Single
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      May 25th, 2024 20:32
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text open-status">
                    Open
                  </Typography>
                }
              />
              <CardContent>
                <Box className="bets-details-wrap">
                  <Box className="bets-details-header">
                    <SvgIcon component="div" className="icon-box">
                      <BasketballIcon />
                    </SvgIcon>
                    <Typography variant="h6" className="heading-name">
                      USA - NBA
                    </Typography>
                  </Box>
                  <Grid className="bets-details-grid">
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Mavericks
                      </Typography>
                    </Box>
                    <Box className="score-wrap">
                      <Box className="score-box">
                        <Typography variant="subtitle1" className="score-text">
                          115
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          -
                        </Typography>
                        <Typography variant="subtitle1" className="score-text">
                          110
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" className="stage-text">
                        Q4 3:42
                      </Typography>
                    </Box>
                    <Box className="team-name-box">
                      <Typography variant="subtitle2" className="team-name">
                        Timberwolves
                      </Typography>
                    </Box>
                  </Grid>
                </Box>
                <List>
                  <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Wager" secondary="$50" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Win" secondary="$91.67" />
                  </ListItem>
                </List>
              </CardContent>
              <CardActions>
                <Button endIcon={<CopyIcon />} className="copy-btn">
                  3480492758
                </Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      </Box> */}
    </MyBetsWrapper>
  );
};

export default MyBets;
