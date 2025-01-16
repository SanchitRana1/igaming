/* eslint-disable template-curly-spacing */
/* eslint-disable no-unused-vars */
import React from 'react';
import { Box, Paper, Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import CustomTableWrapper from '../../components/common-ui/CustomTable/style';
import { generateRandomKey } from '../../helpers/helper';

const TierRewardsTable = ({ transformedTiers, loading }) => (
  <CustomTableWrapper component={Paper}>
    <Table>
      <TableHead>
        <TableRow className="primary-head-row">
          <TableCell>
            <Typography textAlign="Left">Rewards Tier</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`first_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier) => (
                <TableCell key={`${tier?.name}_first_${generateRandomKey()}`}>
                  <Typography textAlign="right">{tier?.name}</Typography>
                </TableCell>
              ))}
        </TableRow>

        <TableRow className="secondary-head-row">
          <TableCell>
            <Typography textAlign="Left">Wager Requirement</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`sec_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier) => (
                <TableCell key={`${tier?.name}sec_${generateRandomKey()}`}>
                  <Typography textAlign="right">{tier?.limit}</Typography>
                </TableCell>
              ))}
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>
            <Typography textAlign="left">Total Rake Back</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`third_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}third_${generateRandomKey()}`}>
                  {index > 0 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Instant Rake Back</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`fourth_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}fourth_${generateRandomKey()}`}>
                  {index > 0 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>
        <TableRow>
          <TableCell>
            <Typography textAlign="left">Level-Up Bonus</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`fifth_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}fifth_${generateRandomKey()}`}>
                  {index > 0 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Tier-Up Bonus</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`sixth_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}sixth_${generateRandomKey()}`}>
                  {index > 1 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Monthly Bonus</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`seventh_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}seventh_${generateRandomKey()}`}>
                  {index > 2 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Bonus Increase</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`eight_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}eight_${generateRandomKey()}`}>
                  {index > 3 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Recent Play Bonus</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`nin_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}nin_${generateRandomKey()}`}>
                  {index > 3 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">VIP Host</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`tenth_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}tenth_${generateRandomKey()}`}>
                  {index > 4 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Concierge Services</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`elet_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}elet_${generateRandomKey()}`}>
                  {index > 5 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">IRL Event Invites</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`twet_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}twet_${generateRandomKey()}`}>
                  {index > 6 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">VIP IRL Events</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`thirteen_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}thirteen_${generateRandomKey()}`}>
                  {index > 7 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>

        <TableRow>
          <TableCell>
            <Typography textAlign="left">Something to Remember</Typography>
          </TableCell>
          {loading
            ? Array(10)
                .fill('')
                .map(() => (
                  <TableCell key={`fourteenth_${generateRandomKey()}`}>
                    <Skeleton variant="rectangular" animation="wave" />
                  </TableCell>
                ))
            : transformedTiers?.map((tier, index) => (
                <TableCell key={`${tier?.name}_fourteenth_${generateRandomKey()}`}>
                  {index > 8 ? (
                    <Box className="reward-img-box">
                      <img src={tier?.tierImg} alt="Icon" />
                    </Box>
                  ) : (
                    ''
                  )}
                </TableCell>
              ))}
        </TableRow>
      </TableBody>
    </Table>
  </CustomTableWrapper>
);
export default TierRewardsTable;
