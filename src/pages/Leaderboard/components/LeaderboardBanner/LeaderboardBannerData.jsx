import React from 'react';
import { Box, Typography } from '@mui/material';
// import {
//   //  useNavigate,
//   useLocation } from 'react-router-dom';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
// import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';

const LeaderboardBannerData = ({ amountText, titleText }) => {
  // const [open, setOpen] = useState(false);
  // const handleNavigate = (path) => {
  //   navigate(path);
  // };
  console.log();

  return (
    <Box className="race-banner-data-wrap">
      <Box className="race-banner-data-box">
        <Box className="title-text-box">
          <Typography variant="h2" className="amount-text">
            {amountText}
          </Typography>
          <Typography variant="h2" className="title-text">
            {titleText}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LeaderboardBannerData;
