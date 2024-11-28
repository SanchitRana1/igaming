import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
// import { getAuthToken } from 'helpers/cookie.helpers'
import { Typography } from '@mui/material';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import RecentGameCard from '../Lobby/Components/RecentGameCard/index';
import { addToFavGamesStart, getRecentGameStart } from '../../../../redux-saga/redux/casino/index';
import { openErrorToaster } from 'helpers/toaster.helpers';
import { getAuthToken } from 'helpers/cookie.helpers';

const RecentGames = () => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { recentGameData ,recentGamemoreLoading , recentGameLoading} = useSelector((state) => state.sportbook.casino);
	const [page, setPage] = useState(1);
	const isLoggedIn = !!getAuthToken();
	const fetchMore = () => {
		setPage(page + 1);
		dispatch(
			getRecentGameStart({
				 limit: 10, pageNo: page + 1,recentGameLoadMore:true
			})
		);
	};

	const handleFavouriteGame = (game) => {
		if (!isLoggedIn) {
		  return openErrorToaster({ message: t('loginFirst') });
		}
		return dispatch(
		  addToFavGamesStart({
			casinoGameId: game?.casino_game_id,
			recentGame:true
		  })
		);
	  };
	return recentGameLoading ? (
		<Loader variant={LOADER_HANDLER_TYPES.content} />
	) : (
		<>
		<Typography className="provider-name">All Recent Games</Typography>
		<div className="view-all-page-wrap mh-50">
			<section className="golabl-casino-section">
				<div className="card-grid">
					{recentGameData?.recentsGames?.length > 0 &&
						recentGameData?.recentsGames?.map((game) => (
							<div key={uuidv4()} className="">
								<div className="theme-card-wrap">
									<div className="theme-card">
										<RecentGameCard game={game} handleFavouriteGame={handleFavouriteGame} />
									</div>
								</div>
							</div>
						))}
				</div>
				{!recentGameData?.recentsGames?.length > 0 && (
					<span className="d-block text-center text-muted p-4 small no-games">
						{t('noGames')}
					</span>
				)}
			</section>

			{recentGamemoreLoading && <Loader variant={LOADER_HANDLER_TYPES.content} />}
			<div className="d-flex justify-content-center align-items-center mt-4">
				<div>
					{recentGameData?.recentsGames?.length > 0 &&
						recentGameData?.count > recentGameData?.recentsGames?.length && (
							<button
								type="button"
								className="btn btn-secondary "
								onClick={() => {
									if (recentGameData?.recentsGames?.length < recentGameData?.count) {
										fetchMore();
									}
								}}
							>
								{t('loadMore')}
							</button>
						)}
				</div>
			</div>
		</div>
		</>
	);
};

export default React.memo(RecentGames);
