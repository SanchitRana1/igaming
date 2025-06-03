import React from 'react';
import { CommonStyleWrapper, WithdrawWrapper } from './style';

const Withdraw = () => {
  console.log();

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <WithdrawWrapper className="withdraw-wrapper">Withdraw</WithdrawWrapper>
    </CommonStyleWrapper>
  );
};

export default Withdraw;
