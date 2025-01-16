import React from 'react';
import {
  Box,
  Divider,
  LinearProgress,
  Paper,
  SvgIcon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { RacesIcon } from '../../assets/icons';
import CustomTableWrapper from '../../components/common-ui/CustomTable/style';
import RacesWrapper from './style';

const Races = () => {
  const progressValue = '60';
  const progressValueText = `${ progressValue }%`;

  return (
    <RacesWrapper>
      <Box className="races-wrap">
        <Box className="races-container">
          <Box className="races-text-box">
            <Typography variant="h6" className="subheading-text">
              <SvgIcon component="div" className="icon-box">
                <RacesIcon />
              </SvgIcon>
              Yeet Races
            </Typography>
            <Typography variant="h1" className="heading-text">
              $1,500,000 Weekly Race
            </Typography>
            <Typography variant="body1" className="pera-text">
              Bet to ascend the ranks and secure a spot in the top 10 to claim a portion of the prize pool! Upon the
              races conclusion, prizes will be immediately credited to your VIP rewards in the equivalent value of BTC.
            </Typography>
          </Box>

          <Box className="races-progress-wrap">
            <Box className="races-progress-box">
              <Typography
                variant="body1"
                className="progress-value-text"
                sx={{ left: `${ progressValueText }`, transform: `translateX(-${ progressValueText })` }}
              >
                2 Days 9 Hours
              </Typography>
              <LinearProgress variant="determinate" value={progressValue} />
              <Box className="text-box">
                <Typography variant="body1" className="progress-text">
                  May 3rd 12:00 EST
                </Typography>
                <Typography variant="body1" className="progress-text">
                  May 10th 11:59 EST
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box className="table-text-box">
            <Box className="text-box">
              <Typography variant="subtitle1" className="title-text">
                Your Rank
              </Typography>
              <Typography variant="subtitle1" className="text">
                1,532nd
              </Typography>
            </Box>
            <Divider orientation="vertical" variant="middle" />
            <Box className="text-box">
              <Typography variant="subtitle1" className="title-text">
                Total Wagered
              </Typography>
              <Typography variant="subtitle1" className="text">
                $4,235.23
              </Typography>
            </Box>
            <Divider orientation="vertical" variant="middle" />
            <Box className="text-box">
              <Typography variant="subtitle1" className="title-text">
                Current Prize
              </Typography>
              <Typography variant="subtitle1" className="text">
                $0.00
              </Typography>
            </Box>
          </Box>

          <Box className="races-table-wrap">
            <CustomTableWrapper component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Typography textAlign="left">Rank</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">User</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">Points</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">Prize</Typography>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Typography textAlign="center">1</Typography>
                    </TableCell>
                    <TableCell>
                      <Box className="rank-cell">
                        <Box className="img-box">
                          <img src="../../../public/assets/images/stock-images/levels/level-chairman.svg" alt="Icon" />
                        </Box>
                        <Typography textAlign="left">LuckyAceJack</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">1,352,152</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">$1,000,000</Typography>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Typography textAlign="center">2</Typography>
                    </TableCell>
                    <TableCell>
                      <Box className="rank-cell">
                        <Box className="img-box">
                          <img src="../../../public/assets/images/stock-images/levels/level-chairman.svg" alt="Icon" />
                        </Box>
                        <Typography textAlign="left">BetBlazer</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">1,302,224</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">$250,000</Typography>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Typography textAlign="center">3</Typography>
                    </TableCell>
                    <TableCell>
                      <Box className="rank-cell">
                        <Box className="img-box">
                          <img src="../../../public/assets/images/stock-images/levels/level-void.svg" alt="Icon" />
                        </Box>
                        <Typography textAlign="left">SpinningKing</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">1,223,452</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography textAlign="left">$100,000</Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CustomTableWrapper>
          </Box>
        </Box>
      </Box>
    </RacesWrapper>
  );
};

export default Races;
