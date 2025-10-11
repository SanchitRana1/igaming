import React, { useMemo } from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { Box, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import ScoreCardWrapper from './style';
import { getEventTeams } from '../../../helpers/sportsBookHelper';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(localizedFormat);

const bgImg = '/assets/images/stock-images/globalImage.png';

const ScoreCard = ({ matchDetails }) => {
  const parsedScore = typeof matchDetails?.score === 'string' ? JSON.parse(matchDetails?.score) : matchDetails?.score;
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(matchDetails?.teams), [matchDetails?.teams]);

  const periods = parsedScore?.periods || [];
  return (
    <ScoreCardWrapper className="score-card-wrapper">
      <Box className="score-card-section">
        <Box className="score-card-wrap">
          <Box className="score-card-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImg})` }} />
            {matchDetails && (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        <Stack direction="row">
                          {matchDetails?.currentState === 'Not started'
                            ? dayjs.utc(matchDetails?.matchDate).local().format('hh:mm A MM/DD/YYYY')
                            : matchDetails?.currentState}
                        </Stack>
                      </TableCell>
                      {periods?.map((info, index) => (
                        <TableCell key={index}>
                          <Stack direction="row">
                            {(info?.matchStatusCode?.en || info?.matchStatusCode || '').split(' ')[0]}
                          </Stack>
                        </TableCell>
                      ))}
                      {parsedScore?.ft && (
                        <TableCell>
                          <Stack direction="row">Final</Stack>
                        </TableCell>
                      )}
                      {!parsedScore && (
                        <TableCell>
                          <Stack direction="row">Final</Stack>
                        </TableCell>
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>
                        <Stack direction="row">{homeTeamName}</Stack>
                      </TableCell>
                      {periods.map((period, idx) => (
                        <TableCell key={idx}>
                          <Stack direction="row">{period.homeScore}</Stack>
                        </TableCell>
                      ))}
                      {parsedScore?.ft && (
                        <TableCell>
                          <Stack direction="row" className="highlighted-score">
                            {parsedScore.ft.split(':')[0]}
                          </Stack>
                        </TableCell>
                      )}
                      {!parsedScore && (
                        <TableCell>
                          <Stack direction="row" className="highlighted-score">
                            -
                          </Stack>
                        </TableCell>
                      )}
                    </TableRow>

                    <TableRow>
                      <TableCell>
                        <Stack direction="row">{awayTeamName}</Stack>
                      </TableCell>
                      {periods.map((period, idx) => (
                        <TableCell key={idx}>
                          <Stack direction="row">{period.awayScore}</Stack>
                        </TableCell>
                      ))}
                      {parsedScore?.ft && (
                        <TableCell>
                          <Stack direction="row" className="highlighted-score">
                            {parsedScore.ft.split(':')[1]}
                          </Stack>
                        </TableCell>
                      )}
                      {!parsedScore && (
                        <TableCell>
                          <Stack direction="row" className="highlighted-score">
                            -
                          </Stack>
                        </TableCell>
                      )}
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        </Box>
      </Box>
    </ScoreCardWrapper>
  );
};

export default ScoreCard;
