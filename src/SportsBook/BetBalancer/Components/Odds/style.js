import { styled } from '@mui/material/styles';
import { Typography } from '@mui/material';

export const OddsWrapper = styled(Typography)(() => ({
	'& .active': {
		backgroundColor: 'var(--secondaryRadialBtn)',
		color: 'var(--button-text)',
	},
}));
