import React from 'react';
import { Container, Typography } from '@mui/material';
import { ComingSoonContainer } from './style';

const ComingSoon = () => (
	<ComingSoonContainer>
		<Container maxWidth="md" className="coming-soon-container">
			<img
				src="/assets/images/coming-soon/development.png"
				style={{ width: '20%' }}
				alt="coming-soon"
			/>
			<Typography variant="h3" className="coming-soon-heading">
				Coming Soon!
			</Typography>
			<Typography
				variant="body1"
				align="center"
				style={{ color: '#fff', marginTop: '20px' }}
			>
				We&apos;re working on something exciting. Stay tuned for updates.
			</Typography>
		</Container>
	</ComingSoonContainer>
);

export default ComingSoon;
