import React from 'react';
import {
  Box,
  //  InputAdornment, Typography
} from '@mui/material';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import RaceTableWrapper from './style';

const RaceTable = ({ columns, data, loading }) => {
  console.log();

  return (
    <RaceTableWrapper className="races-table-wrapper">
      <Box className="races-table-section">
        <Box className="races-table-wrap">
          <CustomTable stickyHeader columns={columns} data={data} loading={loading} />

          {/* <Box className="status-wrap">
            <Box className="status-box">
              <CustomTextField
                inputType="textField"
                inputLabel="Your Status"
                value="$0.00"
                disabled
                InputProps={{
                  startAdornment: <InputAdornment position="start">Wager:</InputAdornment>,
                }}
              />
            </Box>

            <Typography variant="body1" className="para-text">
              Wager Required to make the Leaderboard
            </Typography>
            <Typography variant="h6" className="amount-text">
              $123,456.00
            </Typography>
          </Box> */}
        </Box>
      </Box>
    </RaceTableWrapper>
  );
};

export default RaceTable;
