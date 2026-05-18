import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import FilterIcon from '../../../../assets/icons/Filter';
import { formatName } from '../../../../helpers/helper';

const ProvidersFilter = ({ providerFilter, selectedProvider, setSelectedProvider }) => {
  // console.log('filterOption', providerFilter);
  const { t } = useTranslation();
  const transformedProviders = useMemo(
    () => (providerFilter || []).map((p) => ({ ...p, title: formatName(p.title || '') })),
    [providerFilter]
  );
  const selectedTitle = selectedProvider ? formatName(selectedProvider.title || '') : null;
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
        buttonContent={selectedTitle || t('provider')}
        menuItems={transformedProviders}
        selectedItem={selectedProvider}
        setSelectedItem={setSelectedProvider}
        classCustomMenuDropdown="providers-menu"
        showCheckbox
        // onMenuItemClick={(item) =>{
        //   setSelectedProvider(item)}}
        transformOrigin={{ horizontal: 'center', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
      />
    </Box>
  );
};

export default ProvidersFilter;
