import React from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import RaceBanner from '../components/RaceBanner';
import RaceBannerData from '../components/RaceBanner/RaceBannerData';
import RaceTable from '../components/RaceTable';
import RacesWrapper from '../style';
import useRaces from '../hooks/useRaces';

const MonthlyRaces = () => {
  const { t } = useTranslation();
  const { columns, data, monthlyRacesLoading, formatCurrency } = useRaces({ type: 'monthly', t });
  const { activeRacesConfigs } = useSelector((state) => state.races);

  return (
    <RacesWrapper className="races-wrapper">
      <Box className="races-page-wrap">
        <Box className="races-section">
          <Box className="races-wrap">
            <RaceBanner
              customContent={
                <RaceBannerData
                  type="monthly"
                  endDate={activeRacesConfigs?.monthly?.endDate}
                  // amountText={`$ ${activeRacesConfigs?.monthly?.prizePool}`}
                  amountText={formatCurrency(activeRacesConfigs?.monthly?.prizePool)}
                  titleText={t('monthlyRaces')}
                  config={activeRacesConfigs}
                />
              }
            />

            <RaceTable columns={columns} data={data} loading={monthlyRacesLoading} />
          </Box>
        </Box>
      </Box>
    </RacesWrapper>
  );
};

export default MonthlyRaces;
