import { Box } from '@mui/material';
import React from 'react';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import vipPageTextContent from '../../constant';
import VIPPerksWrapper from './style';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';

const perkGroups = {
  'High Rakeback': ['Rakeback', 'Increased Rakeback'],
  'Monthly Bonus': ['Monthly Bonus', 'Monthly Bonuses', 'Increased Monthly Bonuses'],
  'Weekly Bonus': ['Weekly Bonus', 'Weekly Bonuses'],
  'Daily Bonus': ['Daily Bonus', 'Daily Bonuses', 'Increased Daily Bonus/Reload'],
  'Level-Up Bonus': ['Level-Up Bonus', 'Level up bonuses', 'Increased Level up bonuses'],
  'Tier-Up Bonus': ['Tier-Up Bonus', 'Tier Up Bonuses', 'Increased Tier Up Bonuses'],
  'Birthday Bonus': ['Birthday Bonus'],
  'VIP Host': ['VIP Host', 'Dedicated VIP HOST'],
  'Milestone Rewards': ['Exclusive milestone reward', 'Milestone Rewards'],
  'Personalized Rewards': ['Personalized rewards', 'Personalized Benefits'],
};

const baseCategories = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
const sapphirePlusCategories = ['Sapphire', 'Obsidian', 'Betski Ranger', 'Betski Warrior', 'Betski Royal'];

// const getVipColumns = (rankingItems) => {
//   const uniqueCategories = [...new Set(rankingItems.map(item => item.category))];

//   return [
//     { id: 'vip-rank', label: 'VIP Perk', align: 'left' },
//     ...uniqueCategories.map(cat => ({
//       id: cat.toLowerCase().replace(/\s+/g, '-'),
//       label: cat,
//       align: 'center',
//     })),
//   ];
// };

// // ✅ Generate dynamic rows using normalization
// const getVipRows = (rankingItems) => {
//   const categories = [...new Set(rankingItems.map(i => i.category))];

//   return Object.keys(perkGroups).map(perkGroupName => {
//     const row = { 'vip-rank': perkGroupName };

//     categories.forEach(cat => {
//       const hasPerk = rankingItems.some(item =>
//         item.category === cat &&
//         item.listItems.some(perk => perkGroups[perkGroupName].includes(perk))
//       );

//       row[cat.toLowerCase().replace(/\s+/g, '-')] = hasPerk ? <CircleCheckIcon /> : '';
//     });

//     return row;
//   });
// };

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
const getVipRows = (rankingItems) =>
  Object.keys(perkGroups).map((perkGroupName) => {
    const row = { 'vip-rank': perkGroupName };

    // For Bronze, Silver, Gold, Platinum
    baseCategories.forEach((cat) => {
      const hasPerk = rankingItems.some(
        (item) => item.category === cat && item.listItems.some((perk) => perkGroups[perkGroupName].includes(perk))
      );
      row[cat.toLowerCase()] = hasPerk ? <CircleCheckIcon /> : '';
    });

    // For Sapphire+ (combine multiple categories)
    const hasSapphirePlusPerk = rankingItems.some(
      (item) =>
        sapphirePlusCategories.includes(item.category) &&
        item.listItems.some((perk) => perkGroups[perkGroupName].includes(perk))
    );
    row['sapphire-plus'] = hasSapphirePlusPerk ? <CircleCheckIcon /> : '';

    return row;
  });

const VIPPerks = () => {
  const {
    headingText,
    //  rows,
    // columns
  } = vipPageTextContent.vipPerksTableContent;

  const { rankingItems } = vipPageTextContent.vipRankingContent;

  const columns = getVipColumns(rankingItems);
  const rows = getVipRows(rankingItems);

  // console.log("new", {newcolumns,newrows})
  // console.log("old", {rows, columns})

  return (
    <VIPPerksWrapper className="vip-perks-wrapper">
      <Box className="vip-perks-section">
        <Box className="vip-perks-wrap">
          <CustomHeading headingText={headingText} />

          <CustomTable stickyHeader columns={columns} data={rows} />
        </Box>
      </Box>
    </VIPPerksWrapper>
  );
};

export default VIPPerks;
