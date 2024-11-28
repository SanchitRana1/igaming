import React, { useState } from 'react';
// import {
//   Modal,
//   Popover,
//   Table,
//   Paper,
//   Typography,
//   Button
// } from '@mui/material'
import Loader from 'components/ui-kit/Loader/index';
import { useTranslation } from 'react-i18next';
import { getItem } from 'utils/helper';
import { Grid } from '@mui/material/index';
import useTournamentsPage from '../hooks/useTournamentsPage';
import TournamentsDetails from './TournamentsDetails';

const TournamentsPage = () => {
	const {
		tournamentDetails,
		loading,
		// showModal,
		languageData,
		selectedLanguageCode,
		userBonusId,
		capitalize,
		navigate,
		// setShowModal,
		toggleFavorite,
		weekday,
		claimBonus,
		userDetails,
		currencyId,
		setCurrencyId,
	} = useTournamentsPage();
	const { t } = useTranslation();
	const loggedIn = getItem('loggedIn');
	const [overlayEnabled, setOverlayEnabled] = useState(false);

	const settings = {
		initialSlide: 0,
		slidesToShow: 5.3,
		slidesToScroll: 4,
		speed: 500,
		dots: false,
		infinite: false,
		responsive: [
			{
				breakpoint: 1920,
				settings: {
					slidesToShow: 4.3,
					slidesToScroll: 4,
				},
			},
			{
				breakpoint: 1199,
				settings: {
					slidesToShow: 4.1,
					slidesToScroll: 4,
				},
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 3.1,
					slidesToScroll: 3,
				},
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 2.1,
					slidesToScroll: 2,
				},
			},
			{
				breakpoint: 480,
				settings: {
					arrows: true,
					slidesToShow: 2.1,
					slidesToScroll: 2,
				},
			},
		],
	};

	return (
		<div className="promotion-detail-page">
			{loading ? (
				<Grid style={{ display: 'flex', justifyContent: 'center' }}>
					<Loader bottom="2%" />
				</Grid>
			) : (
				<>
					<TournamentsDetails
						tournamentDetails={tournamentDetails}
						claimBonus={claimBonus}
						languageData={languageData}
						weekday={weekday}
						state={userBonusId}
						navigate={navigate}
						t={t}
						loggedIn={loggedIn}
						userDetails={userDetails}
						selectedLanguageCode={selectedLanguageCode}
						overlayEnabled={overlayEnabled}
						setOverlayEnabled={setOverlayEnabled}
						toggleFavorite={toggleFavorite}
						settings={settings}
						capitalize={capitalize}
						currencyId={currencyId}
						setCurrencyId={setCurrencyId}
					/>

					{/* <Modal open={showModal} onClose={() => setShowModal(false)} className='countrymodal'>
              <div className='topdiv mx-auto'>
                <Paper elevation={3}>
                  <Typography variant='h6' align='center' style={{ padding: '16px' }}>
                    {t('withdrawalRequestPending')}&nbsp;{' '}
                    <span style={{ color: 'var(--danger)' }}>{t('cancel')}</span> {t('yourRequest')}.
                  </Typography>
                  <Button
                    variant='contained'
                    color='primary'
                    fullWidth
                    onClick={() => {
                      setShowModal(false)
                      navigate(`/${selectedLanguageCode?.toLowerCase()}/account/withdraw`, { state: { tab: 'withdraw' } })
                    }}
                  >
                    {t('ok')}
                  </Button>
                </Paper>
              </div>
            </Modal> */}
				</>
			)}
		</div>
	);
};

export default TournamentsPage;
