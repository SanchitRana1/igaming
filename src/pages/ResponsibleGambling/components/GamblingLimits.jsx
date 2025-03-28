import React, { useState } from 'react'
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import ResponsibleGamblingContentCard from '../../../components/Common_UI/ResponsibleGamblingContentCard/ResponsibleGamblingContentCard'
import responsibleGamblingTextContent from './constant';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';

const limitTypeOptions = [
  { value: 'loss', label: 'Loss' },
  { value: 'wager', label: 'Wager' },
];

const limitPeriodOptions = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const GamblingLimits = () => {
  const [selectedLimitTypeOption, setSelectedLimitTypeOption] = useState('loss');
  const handleSelectChangeLimitType = (event) => {
    setSelectedLimitTypeOption(event.target.value);
  };
  
  const [selectedLimitPeriodOption, setSelectedLimitPeriodOption] = useState('day');
  const handleSelectChangeLimitPeriod = (event) => {
    setSelectedLimitPeriodOption(event.target.value);
  };

  return (
    <ResponsibleGamblingContentCard
      bgImgSrc={responsibleGamblingTextContent.bgImgSrc}
      brandLogo={responsibleGamblingTextContent.brandLogo}
      title="Gambling Limits"
      cardActions={
        <CustomButton buttonType="primary" type="submit">Add Limit</CustomButton>
      }
    >
      <Box className="text-box">
        <Typography variant="h5" className="heading-text">{responsibleGamblingTextContent.gamblingLimitsContent.headingText}</Typography>
        <Typography component="p" className="para-text">{responsibleGamblingTextContent.gamblingLimitsContent.paraText}</Typography>
      </Box>

      <Grid container spacing={1.5} mt={0}>
        <Grid item md={12} us={12}>
          <CustomTextField
            inputType="selectField"
            inputLabel="Limit Type"
            value={selectedLimitTypeOption}
            onChange={handleSelectChangeLimitType}
            options={limitTypeOptions}
            placeholder={selectedLimitTypeOption}
          />
        </Grid>

        <Grid item md={12} us={12}>
          <CustomTextField
            inputType="textField"
            inputLabel="Limit Amount"
            placeholder="Enter Limit Amount"
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Box className="icon-box">
                    <img
                      src="../../../../public/assets/images/stock-images/currency-usd-img.webp"
                      alt="Currency"
                    />
                  </Box>
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item md={12} us={12}>
          <CustomTextField
            inputType="selectField"
            inputLabel="Limit Period"
            value={selectedLimitPeriodOption}
            onChange={handleSelectChangeLimitPeriod}
            options={limitPeriodOptions}
            placeholder={selectedLimitPeriodOption}
          />
        </Grid>
      </Grid>
    </ResponsibleGamblingContentCard>
  )
}

export default GamblingLimits