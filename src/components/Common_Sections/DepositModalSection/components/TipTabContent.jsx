import React from 'react';
import { TipTabContentWrapper } from './style';
import Tip from './sub-components/Tip';

const TipTabContent = () => {
  console.log();

  return (
    <TipTabContentWrapper className="fiat-tab-content-wrapper">
      <Tip />
    </TipTabContentWrapper>
  );
};

export default TipTabContent;
