import React from 'react';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import LeaderboardTableWrapper from './style';

// const columns = [
//   { id: "rank", label: "Rank", align: "left" },
//   { id: "user", label: "User", align: "left" },
//   { id: "wagered", label: "Wagered", align: "left" },
//   { id: "betski", label: "Betski", align: "right" },
// ];

// const data = [];

const LeaderboardTable = ({ columns, data, loading }) => {
  console.log();

  return (
    <LeaderboardTableWrapper className="leaderboard-table-wrapper">
      <CustomTable stickyHeader columns={columns} data={data} loading={loading} />
    </LeaderboardTableWrapper>
  );
};

export default LeaderboardTable;
