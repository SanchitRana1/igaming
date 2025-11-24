import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import FilterIcon from '../../../../assets/icons/Filter';

const ProvidersFilter = ({ providerFilter, selectedProvider, setSelectedProvider }) => {
  // console.log('filterOption', providerFilter);
  const { t } = useTranslation();
  return (
    <Box className="filter-box">
      <Box className="label-text-box">
        <Box className="icon-box">
          <FilterIcon />
        </Box>
        <Typography variant="h6" className="label-text">
          {t('filterBy')}
        </Typography>
      </Box>
      <CustomMenuDropdown
        buttonMode="customButton"
        buttonType="tertiary"
        buttonContent={selectedProvider?.title || t('provider')}
        menuItems={providerFilter}
        selectedItem={selectedProvider}
        setSelectedItem={setSelectedProvider}
        // onMenuItemClick={(item) =>{
        //   setSelectedProvider(item)}}
        transformOrigin={{ horizontal: 'center', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
      />
    </Box>
  );
};

export default ProvidersFilter;
