import { Box } from '@mui/material';
import React from 'react';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import vipPageTextContent from '../../constant';
import VIPPerksWrapper from './style';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';

const VIPPerks = () => {
  const {
    headingText,
    //  rows,
    // columns
    perkGroups,
    baseCategories,
    sapphirePlusCategories,
  } = vipPageTextContent.vipPerksTableContent;

  const { rankingItems } = vipPageTextContent.vipRankingContent;

  // ✅ Generate table columns
  const getVipColumns = () => [
    { id: 'vip-rank', label: 'VIP Perk', align: 'left' },
    ...baseCategories.map((cat) => ({
      id: cat.toLowerCase(),
      label: cat,
      align: 'center',
    })),
    { id: 'sapphire-plus', label: 'Sapphire+', align: 'center' },
  ];
  // ✅ Generate table rows dynamically
  const getVipRows = (items) =>
    Object.keys(perkGroups).map((perkGroupName) => {
      const row = { 'vip-rank': perkGroupName };

      // For Bronze, Silver, Gold, Platinum
      baseCategories.forEach((cat) => {
        const hasPerk = items.some(
          (item) => item.category === cat && item.listItems.some((perk) => perkGroups[perkGroupName].includes(perk))
        );
        row[cat.toLowerCase()] = hasPerk ? <CircleCheckIcon /> : '';
      });

      // For Sapphire+ (combine multiple categories)
      const hasSapphirePlusPerk = items.some(
        (item) =>
          sapphirePlusCategories.includes(item.category) &&
          item.listItems.some((perk) => perkGroups[perkGroupName].includes(perk))
      );
      row['sapphire-plus'] = hasSapphirePlusPerk ? <CircleCheckIcon /> : '';

      return row;
    });

  const columns = getVipColumns(rankingItems);
  const rows = getVipRows(rankingItems);

  return (
    <VIPPerksWrapper className="vip-perks-wrapper">
      <Box className="vip-perks-section">
        <Box className="vip-perks-wrap">
          <CustomHeading headingText={headingText} />

          <CustomTable stickyHeader columns={columns} data={rows} loading={false} />
        </Box>
      </Box>
    </VIPPerksWrapper>
  );
};

export default VIPPerks;
