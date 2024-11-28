import React from 'react';
import { Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import betPlaceIcon from '../../Assets/Images/sports-icon/betplace.svg';

const SuccessBetPlaced = () => {
	const { t } = useTranslation();
	return (
		<Grid
			className="betPlaceContent"
			display="flex"
			alignItems="center"
			gap={1.5}
		>
			<Grid>
				<img src={betPlaceIcon} alt="betPlaceIcon" />
			</Grid>
			<Grid>
				<Typography>{t('placeYourBet')}</Typography>
				<Typography variant="span">{t('yourSelectionArea')}</Typography>
			</Grid>
		</Grid>
	);
};

export default SuccessBetPlaced;
