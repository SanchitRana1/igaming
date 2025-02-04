import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CircularProgress,
  Grid,
  List,
  ListItem,
  ListItemText,
  SvgIcon,
  Typography,
} from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import NoDataFound from '../../../components/common-ui/NoDataFound';
import BetsPagination from './BetsPagination';
import { CheckOnlyIcon, CloseXIcon, CopyIcon } from '../../../assets/icons';
import { BET_FILTER, BET_SETTLEMENT_STATUS, BET_STATUS } from '../../../constants';
import { checkIs2Column, formatMarketName, getOddName } from '../../../helpers/sportsBookHelper';
import OutcomePrice from '../shared/OutcomePrice';
import notify from '../../../helpers/notify.helpers';
import CashoutBtn from './CashoutBtn';
import { getCashoutStart } from '../../../redux-saga/sportsbook/myBets/myBets.redux';
import { compareInString } from '../../../helpers/helper';

dayjs.extend(advancedFormat);

const Transactions = ({ loaderRef }) => {
  const { loading, transactions } = useSelector((state) => state.sportsbook.myBets);
  const { i18n, t } = useTranslation();
  const dispatch = useDispatch();

  const copyBetslipId = async (id, isBet) => {
    if (window.isSecureContext && navigator?.clipboard) {
      await navigator.clipboard
        .writeText(id)
        .then(() => {
          if (isBet) {
            notify('SUCCESS', 'Bet Id copied', 'bottom-left');
          } else {
            notify('SUCCESS', 'Betslip Id copied', 'bottom-left');
          }
        })
        .catch(() => {
          notify('ERROR', 'Copy Failed', 'bottom-left');
        });
    }
  };

  const handleCashout = (betslipId) => {
    if (betslipId) {
      dispatch(getCashoutStart({ betslipId }));
    }
  };

  const getStatusClass = (status) => {
    let statusClass = '';
    switch (`${ status }`) {
      case '1': {
        statusClass = 'win-status';
        break;
      }
      case '0': {
        statusClass = 'loss-status';
        break;
      }
      case '-1': {
        statusClass = 'cancelled-status';
        break;
      }
      case '3': {
        statusClass = 'refunded-status';
        break;
      }
      default: {
        statusClass = 'open-status';
      }
    }
    return statusClass;
  };

  // const getHalfSettlementAmount = ({ type, price, stake }) => {
  //   if (type === 'half_won') {
  //     return new Decimal(Number(price || 0)).plus(1).dividedBy(2).times(stake).toFixed(9);
  //   }
  //   if (type === 'half_lost') {
  //     return new Decimal(Number(stake || 0)).dividedBy(2).toFixed(9);
  //   }
  //   return '';
  // };

  return loading ? (
    <Box display="flex" justifyContent="center" alignItems="center" textAlign="center">
      <CircularProgress />
    </Box>
  ) : transactions.length ? (
    <>
      <Grid container spacing={1}>
        {transactions.map((transaction) => (
          <Grid
            key={`${ transaction?.betslipId }${ transaction?.createdAt }`}
            item
            xxxl={3}
            xxl={4}
            xl={4}
            lg={4}
            xm={6}
            md={6}
            sm={12}
            xs={12}
          >
            <Card>
              <CardHeader
                title={
                  <Box className="bet-type-box">
                    <Typography variant="h6" className="text-1">
                      {compareInString(transaction?.betType, '1') ? 'Single' : 'Combo'}
                    </Typography>
                    <Typography variant="h6" className="text-2">
                      {/* May 25th, 2024 20:32 */}
                      {dayjs(transaction.createdAt).format('MMMM Do, YYYY HH:mm')}
                    </Typography>
                  </Box>
                }
                subheader={
                  <Typography variant="h6" className="status-text live-status">
                    {BET_STATUS?.[ transaction?.settlementStatus ] || ''}
                  </Typography>
                }
              />
              <CardContent>
                {/* <Box className="bets-details-wrap">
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
                </Box> */}
                <Box className={`bets-details-wrap ${ !compareInString(transaction?.betType, '1') ? 'combo-bet' : '' }`}>
                  <List className="bets-details-list">
                    {transaction.bets.map((bet) => {
                      const { is2Column, specifier } = checkIs2Column(bet?.market?.specifier);
                      const oddName = getOddName(
                        bet?.outcome?.marketOutcome?.outcomeName[ i18n.language ],
                        bet?.outcome?.specialBetValue,
                        is2Column
                      );
                      const statusClass = getStatusClass(bet?.settlementStatus);
                      const outcomeSpecifier = bet?.specialBetValue || '';
                      const marketName = formatMarketName(
                        bet?.market?.marketName?.en,
                        specifier?.[ 0 ] || null,
                        outcomeSpecifier
                      );
                      // const statusClass = compareInString(bet?.settlementStatus, '1')
                      //   ? 'win-status'
                      //   : compareInString(bet?.settlementStatus, '0')
                      //     ? 'loss-status'
                      //     : compareInString(bet?.settlementStatus, '-1')
                      //       ? 'cancelled-status'
                      //       : compareInString(bet?.settlementStatus, '3')
                      //         ? 'refunded-status'
                      //         : 'open-status';

                      return (
                        <ListItem key={`${ bet.betId } ${ bet?.awayTeamId } ${ bet.outcomeId }`}>
                          <ListItemText
                            className="bet-list-item"
                            primary={
                              <>
                                <Box className="bets-details-header">
                                  <SvgIcon component="div" className="icon-box">
                                    {bet?.sport?.imageUrl ? (
                                      <img src={bet?.sport?.imageUrl} alt="" width="14px" height="14px" />
                                    ) : null}
                                  </SvgIcon>
                                  <Typography variant="body1">
                                    {bet?.sport?.sportName?.[ i18n.language || 'en' ]}
                                  </Typography>
                                </Box>
                                <Typography>{bet?.tournament?.tournamentName?.[ i18n.language ]}</Typography>
                                <Typography>
                                  {`${ bet?.homeTeam?.teamName?.[ i18n.language ] || '' } - ${ bet?.awayTeam?.teamName?.[ i18n.language ] || '' }`}
                                </Typography>
                                <Typography>{marketName || ''}</Typography>
                                <Typography>
                                  {`( ${ oddName } )`}
                                  <span>
                                    <OutcomePrice oddValue={bet?.price} />
                                  </span>
                                </Typography>
                                <Typography
                                  variant="body1"
                                  className="bet-id"
                                  onClick={() => copyBetslipId(bet?.betslipId, true)}
                                >
                                  <CopyIcon />
                                  {`ID - ${ bet?.betslipId }`}
                                </Typography>
                              </>
                            }
                            secondary={
                              <>
                                {compareInString(bet?.settlementStatus, '1') ? (
                                  <SvgIcon component="div" className="icon-box">
                                    <CheckOnlyIcon className="win-status" />
                                  </SvgIcon>
                                ) : null}
                                {compareInString(bet?.settlementStatus, '0') ? (
                                  <SvgIcon component="div" className="icon-box">
                                    <CloseXIcon className="loss-status" />
                                  </SvgIcon>
                                ) : null}
                                <Typography variant="h6" className={`status-text ${ statusClass }`}>
                                  {BET_SETTLEMENT_STATUS[ `${ bet?.settlementStatus }` ]}
                                </Typography>
                              </>
                            }
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
                <List>
                  {/* <ListItem>
                    <ListItemText primary="Dallas Mavericks +3.5" secondary="-120" />
                  </ListItem> */}
                  <ListItem>
                    <ListItemText
                      primary="Wager"
                      secondary={`${ Number(transaction?.stake).toFixed(9) || '' } ${ transaction.currency }`}
                    />
                  </ListItem>
                  {transaction?.cashoutAmount ? (
                    <ListItem>
                      <ListItemText
                        primary="Cashout"
                        secondary={`${ Number(transaction?.cashoutAmount).toFixed(9) || '' } ${ transaction.currency }`}
                      />
                    </ListItem>
                  ) : null}
                  {transaction?.settlementStatus === 'in_game' ? (
                    <ListItem>
                      <ListItemText
                        primary={transaction?.settlementStatus === 'won' ? 'Win' : 'Possible Win'}
                        secondary={`${ Number(transaction?.possibleWinAmount).toFixed(9) || '-' } ${ transaction.currency }`}
                      />
                    </ListItem>
                  ) : null}
                  {transaction?.settlementStatus === 'won' ? (
                    <ListItem>
                      <ListItemText
                        primary="Win"
                        secondary={`${ Number(transaction?.creditAmount || 0).toFixed(9) || '-' } ${ transaction.currency }`}
                      />
                    </ListItem>
                  ) : null}
                  {transaction?.settlementStatus === 'half_lost' || transaction?.settlementStatus === 'half_won' ? (
                    <ListItem>
                      <ListItemText
                        primary={transaction?.settlementStatus === 'half_lost' ? 'Refund' : 'Win'}
                        secondary={`${ Number(transaction?.creditAmount || 0).toFixed(9) || '-' } ${ transaction.currency }`}
                      />
                    </ListItem>
                  ) : null}
                </List>
                {transaction.settlementStatus === BET_FILTER.IN_GAME ? (
                  <CashoutBtn handleCashout={handleCashout} betslipId={transaction?.betslipId} t={t} />
                ) : null}
              </CardContent>
              <CardActions>
                <Button
                  onClick={() => copyBetslipId(transaction?.betslipId, false)}
                  endIcon={<CopyIcon />}
                  className="copy-btn"
                >
                  {transaction?.betslipId}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      <BetsPagination loaderRef={loaderRef} />
    </>
  ) : (
    <NoDataFound tKey="COMMON.NO_DATA_FOUND" />
  );
};

export default Transactions;
