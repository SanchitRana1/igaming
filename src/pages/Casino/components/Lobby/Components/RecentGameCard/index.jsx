/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/prop-types */
import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FavouriteIcon from 'components/molecules/FavouriteIcon/index';
import { getAuthToken } from 'helpers/cookie.helpers';
import { GameImg } from 'components/molecules/GameImage/index';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import { openErrorToaster } from 'helpers/toaster.helpers';
import { useTranslation } from 'react-i18next';

const RecentGameCard = (props) => {
	const { game, searchPopup = false, closeModal , handleFavouriteGame} = props;
	// const { language } = useSelector((state) => state?.auth);
	const navigate = useNavigate();
	const { t } = useTranslation();
	const authToken = getAuthToken();
	const { [LOADER_HANDLER_TYPES.submit]: loading } = useSelector(
		(state) => state.loader
	);
	const [gameId, setGameId] = useState(null);
	const onGamePlayRedirect = useCallback(
		(gme) => {
			if (authToken) {
				navigate(
					`/casino/play-game/${gme.casino_game_id}`
				);
			} else {
				openErrorToaster({ message: t('loginFirstPlay') });
			}
			if (searchPopup && authToken) {
				closeModal(false);
			}
		},
		[authToken, searchPopup]
	);
	useEffect(() => {
		if (!loading) {
			setGameId(null);
		}
	}, [loading]);

	return (
		<div className="theme-card-wrap">
			<div className="theme-card">
				<div className="casino-img-wrap">
					<GameImg
						shouldLoad={false}
						imgSrc={game?.thumbnail_url?.s1
							?game?.thumbnail_url?.s1 : game?.thumbnail_url?.s2}
					/>


            <span onClick={() => game.favouriteGame ? handleFavouriteGame(game) : handleFavouriteGame(game)}>
              <FavouriteIcon fill={game?.favouriteGame ? 'red' : 'none'} />
            </span>
          
					<div className="card-overlay">
						{loading && gameId === game?.casino_game_id ? (
							<Loader variant={LOADER_HANDLER_TYPES.submit} />
						) : (
							<>
							<span onClick={() => onGamePlayRedirect(game)}>
								<img
									src="/assets/images/casino/play-btn.png"
									alt="Play Btn"
									className="play-now-button m-0"
								/>
								<span className="play-now-text">{t('playNow')}</span>
							</span>
							<span onClick={() => game.favouriteGame ? handleFavouriteGame(game) : handleFavouriteGame(game)}>
              <FavouriteIcon fill={game?.favouriteGame ? 'red' : 'none'} />
            </span>
							</>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default React.memo(RecentGameCard);
