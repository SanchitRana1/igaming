import { Box } from '@mui/material';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import getVipPageTextContent from '../../constant';
import VIPPerksWrapper from './style';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';

const VIPPerks = () => {
  const { t, i18n } = useTranslation();
  const vipPageTextContent = getVipPageTextContent();
  const {
    headingText,
    //  rows,
    // columns
    perkGroups,
    baseCategories,
    sapphirePlusCategories,
  } = vipPageTextContent.vipPerksTableContent;

  const { rankingItems } = vipPageTextContent.vipRankingContent;

  // ✅ Generate table columns and rows with useMemo for proper re-rendering
  const columns = useMemo(
    () => [
      { id: 'vip-rank', label: t('vipPerk'), align: 'left' },
      ...baseCategories.map((cat) => ({
        id: cat.toLowerCase(),
        label: t(cat.toLowerCase()),
        align: 'center',
      })),
      { id: 'sapphire-plus', label: t('sapphirePlus'), align: 'center' },
    ],
    [baseCategories, t]
  );

  const rows = useMemo(
    () =>
      Object.keys(perkGroups).map((perkGroupName, index) => {
        const row = { 'vip-rank': perkGroupName };

        // For Bronze, Silver, Gold, Platinum
        baseCategories.forEach((cat) => {
          const hasPerk = rankingItems.some(
            (item) => item.category === cat && item.listItems.some((perk) => perkGroups[perkGroupName].includes(perk))
          );
          row[cat.toLowerCase()] = hasPerk ? (
            <CircleCheckIcon
              key={`${perkGroupName.replace(/\s+/g, '-')}-${cat.toLowerCase()}-${index}-${i18n.language}`}
            />
          ) : (
            ''
          );
        });

        // For Sapphire+ (combine multiple categories)
        const hasSapphirePlusPerk = rankingItems.some(
          (item) =>
            sapphirePlusCategories.includes(item.category) &&
            item.listItems.some((perk) => perkGroups[perkGroupName].includes(perk))
        );
        row['sapphire-plus'] = hasSapphirePlusPerk ? (
          <CircleCheckIcon key={`${perkGroupName.replace(/\s+/g, '-')}-sapphire-plus-${index}-${i18n.language}`} />
        ) : (
          ''
        );

        return row;
      }),
    [perkGroups, baseCategories, sapphirePlusCategories, rankingItems, i18n.language]
  );

  return (
    <VIPPerksWrapper className="vip-perks-wrapper">
      <Box className="vip-perks-section">
        <Box className="vip-perks-wrap">
          <CustomHeading headingText={headingText} />

          <CustomTable key={i18n.language} stickyHeader columns={columns} data={rows} loading={false} />
        </Box>
      </Box>
    </VIPPerksWrapper>
  );
};

export default VIPPerks;
