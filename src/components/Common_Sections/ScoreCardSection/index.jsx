import React, { useMemo } from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { Box, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useSelector } from 'react-redux';
import ScoreCardWrapper from './style';
import { getEventTeams } from '../../../helpers/sportsBookHelper';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(localizedFormat);
const bgImg = '/assets/images/stock-images/globalImage.png';

const sportBannerMap = {
  basketball: '/assets/images/stock-images/basketball.webp',
  cricket: '/assets/images/stock-images/cricket.webp',
  darts: '/assets/images/stock-images/darts.webp',
  f1: '/assets/images/stock-images/F1.webp',
  football: '/assets/images/stock-images/football.webp',
  futsal: '/assets/images/stock-images/futsal.webp',
  golf: '/assets/images/stock-images/GOLF.webp',
  handball: '/assets/images/stock-images/HANDBALL.webp',
  hockey: '/assets/images/stock-images/HOCKEY FIELD.webp',
  horse: '/assets/images/stock-images/horse.webp',
  'ice hockey': '/assets/images/stock-images/ICE HOCKEY.webp',
  lacrosse: '/assets/images/stock-images/LACROSSE .webp',
  mma: '/assets/images/stock-images/MMA.webp',
  nfl: '/assets/images/stock-images/NFL .webp',
  rugby: '/assets/images/stock-images/RUGBY .webp',
  soccer: '/assets/images/stock-images/SOCCER .webp',
  'table tennis': '/assets/images/stock-images/TABLE TENNIS.webp',
  tennis: '/assets/images/stock-images/TENNIS.webp',
  volleyball: '/assets/images/stock-images/VOLLEYBALL.webp',
  footy: '/assets/images/stock-images/footcell.webp',
};

const ScoreCard = ({ matchDetails }) => {
  const parsedScore = typeof matchDetails?.score === 'string' ? JSON.parse(matchDetails?.score) : matchDetails?.score;
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(matchDetails?.teams), [matchDetails?.teams]);
  const periods = parsedScore?.periods || [];

  // get all sports from redux to resolve sport names by id (consistent with other components)
  const allSports = useSelector((state) => state.sportsbook?.sport?.allSports || []);

  const getBannerForMatch = () => {
    // Try sportInfo inside matchDetails first
    let sportName = matchDetails?.sportInfo?.sportName?.en || matchDetails?.sportInfo?.sportName || '';

    if (!sportName && matchDetails?.sportId) {
      const sport = allSports.find((s) => String(s.sportId) === String(matchDetails.sportId));
      sportName = sport?.sportName?.en || sport?.sportName || '';
    }
    if (!sportName) {
      sportName = matchDetails?.sportName?.en || matchDetails?.sportName || '';
    }

    const normalized = (sportName || '').toString().trim().toLowerCase();

    // handle some common variants
    const keyCandidates = [
      normalized,
      normalized.replace(/\s+/g, ' '),
      normalized.replace(/\s+/g, ''),
      normalized.replace(/-/g, ' '),
    ].filter(Boolean);

    const found = keyCandidates.find((k) => !!sportBannerMap[k]);
    if (found) return sportBannerMap[found];

    // additional heuristics
    if (normalized.includes('american') && normalized.includes('football')) return sportBannerMap.nfl || bgImg;
    if (normalized.includes('football') || normalized.includes('soccer')) return sportBannerMap.soccer || bgImg;
    if (normalized.includes('basket')) return sportBannerMap.basketball || bgImg;
    if (normalized.includes('table') && normalized.includes('tennis')) return sportBannerMap['table tennis'] || bgImg;

    return bgImg;
  };
  const bannerImg = getBannerForMatch();
  // encode URL to handle spaces and special chars in filenames (eg. "TABLE TENNIS.png")
  const bannerImgEscaped = bannerImg ? encodeURI(bannerImg) : bannerImg;
  return (
    <ScoreCardWrapper className="score-card-wrapper">
      <Box className="score-card-section">
        <Box className="score-card-wrap">
          <Box className="score-card-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url("${bannerImgEscaped}")`, zIndex: 0 }}>
              {/* Also render an <img> to make 404s visible in devtools and provide an onError fallback */}
              <img
                src={bannerImgEscaped}
                alt={matchDetails?.sportName?.en || 'sport banner'}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
                onError={(e) => {
                  // fallback to default background image if specific banner not found
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = bgImg;
                }}
              />
            </Box>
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
