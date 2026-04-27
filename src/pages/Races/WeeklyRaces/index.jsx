import React from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import RaceBanner from '../components/RaceBanner';
import RaceBannerData from '../components/RaceBanner/RaceBannerData';
import RaceTable from '../components/RaceTable';
import RacesWrapper from '../style';
import useRaces from '../hooks/useRaces';
// import { formatPrizePool } from '../../../helpers/helper';

const WeeklyRaces = () => {
  const { t } = useTranslation();
  const { columns, data, weeklyRacesLoading, formatCurrency } = useRaces({ type: 'weekly', t });
  const { activeRacesConfigs } = useSelector((state) => state.races);

  return (
    <RacesWrapper className="races-wrapper">
      <Box className="races-page-wrap">
        <Box className="races-section">
          <Box className="races-wrap">
            <RaceBanner
              customContent={
                <RaceBannerData
                  type="weekly"
                  endDate={activeRacesConfigs?.weekly?.endDate}
                  // amountText={`$ ${activeRacesConfigs?.weekly?.prizePool}`}
                  amountText={formatCurrency(activeRacesConfigs?.weekly?.prizePool)}
                  titleText={t('weeklyRaces')}
                  config={activeRacesConfigs}
                />
              }
            />

            <RaceTable columns={columns} data={data} loading={weeklyRacesLoading} />
          </Box>
        </Box>
      </Box>
    </RacesWrapper>
  );
};

export default WeeklyRaces;
