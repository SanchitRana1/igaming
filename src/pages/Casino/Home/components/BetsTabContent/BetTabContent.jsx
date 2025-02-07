import React from 'react';
import CustomTable from '../../../../../components/Common_UI/CustomTable';
import casinoPageTabsTextContent from './constant';

const BetTabContent = () => {
  const { columns, rows } = casinoPageTabsTextContent.casinoLobbyTableContent[0];

  return <CustomTable stickyHeader columns={columns} data={rows} />;
};

export default BetTabContent;
