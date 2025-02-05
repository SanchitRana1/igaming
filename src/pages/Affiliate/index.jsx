// /* eslint-disable template-curly-spacing */
// /* eslint-disable array-bracket-spacing */
// import React from 'react';
// import { Box, Tab, Tabs } from '@mui/material';
// import AffiliateWrapper from './style';
// import CreateCode from './CreateCode';
// import ClaimBox from './ClaimBox';
// import RefferalCodes from './RefferalCodes';
// import RefferedUsers from './RefferedUsers';
// import useTableData from './useTableData';

// const CustomTabPanel = (props) => {
//   const { children, value, index, ...other } = props;

//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`simple-tabpanel-${index}`}
//       aria-labelledby={`simple-tab-${index}`}
//       // eslint-disable-next-line react/jsx-props-no-spreading
//       {...other}
//     >
//       {value === index && <Box>{children}</Box>}
//     </div>
//   );
// };

// const Affiliate = () => {
//   const [value, setValue] = React.useState(0);

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };
//   const { fetchCodesLoading, fetchUsersLoading, refferedUsers, codes, userData, createCodeSuccess, claimSuccess } =
//     useTableData();
//   return (
//     <AffiliateWrapper>
//       <Box className="affiliate-wrap">
//         <Box className="affiliate-container">
//           <CreateCode handleChange={handleChange} affiliateStatus={userData ? userData?.isAffiliate : true} />
//           <ClaimBox />
//         </Box>

//         <Tabs
//           value={value}
//           onChange={handleChange}
//           variant="scrollable"
//           scrollButtons
//           allowScrollButtonsMobile
//           aria-label="scrollable force tabs example"
//         >
//           <Tab label="My Codes" />
//           <Tab label="Referred Users" />
//         </Tabs>

//         {value === 0 ? (
//           <CustomTabPanel value={value} index={0}>
//             <RefferalCodes
//               loading={fetchCodesLoading}
//               data={codes}
//               isAffiliateEnabled={userData ? userData?.isAffiliate : true}
//               createCodeSuccess={createCodeSuccess}
//               claimSuccess={claimSuccess}
//             />
//           </CustomTabPanel>
//         ) : null}

//         {value === 1 ? (
//           <CustomTabPanel value={value} index={1}>
//             <RefferedUsers loading={fetchUsersLoading} data={refferedUsers} />
//           </CustomTabPanel>
//         ) : null}
//       </Box>
//     </AffiliateWrapper>
//   );
// };
// export default Affiliate;
