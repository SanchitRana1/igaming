import React from 'react';
import { styled, Tooltip, tooltipClasses } from '@mui/material';

const FieldTooltipWrapper = styled(({ className, ...props }) => (
  // eslint-disable-next-line react/jsx-props-no-spreading
  <Tooltip {...props} classes={{ popper: className }} />
  // eslint-disable-next-line no-unused-vars
))(({ theme }) => ({
  [ `& .${ tooltipClasses.tooltip }` ]: {
    // border: `2px solid ${ theme.palette.danger.main }`,
    color: '#fff',
    backgroundColor: '#323738',
    fontSize: '0.8rem',
    // fontSize: 11,
  },
}));

export default FieldTooltipWrapper;
