import React from 'react';
import { Box, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import ScoreCardWrapper from './style';

const ScoreCard = () => {
  console.log();

  return (
    <ScoreCardWrapper classname="score-card-wrapper">
      <Box className="score-card-section">
        <Box className="score-card-wrap">
          <Box className="score-card-box">
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Stack direction="row">Heading</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">1st</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">2nd</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">3rd</Stack>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Stack direction="row">Team Name 1</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">4</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">6</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">8</Stack>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Stack direction="row">Team Name 2</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">5</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">7</Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row">9</Stack>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Box>
    </ScoreCardWrapper>
  );
};

export default ScoreCard;
