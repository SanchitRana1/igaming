/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
	getLeaderBoardDetails,
	getTournamentDetails,
	getTournamentTransactionsDetails,
} from 'redux-thunk/thunk/tournament.thunk';

const useTournamentsPage = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	// const { t } = useTranslation()
	const { id } = useParams();
	const tournamentId = Number(id);
	const page = 1;
	const perPage = 10;
	const { selectedLanguageCode } = useSelector((state) => state.language);
	const { isLoggedIn} = useSelector((state) => state?.sportbook?.authentication)

	const { tournamentDetails, leaderBoardData } = useSelector(
		(state) => state.tournament
	);
	const { userDetails, user } = useSelector((state) => state.user);
	const { languageData } = useSelector((state) => state.language);
	const { allCurrencies } = useSelector((state) => state.gameSetting);
	const [showModal, setShowModal] = useState(false);
	const [currencyId, setCurrencyId] = useState(null);

	const defaultCurrencyId = allCurrencies?.find(
		(data) => data?.isDefault === true
	)?.id;

	useEffect(() => {
		if (currencyId) {
			dispatch(
				getTournamentDetails({
					tournamentId,
					currencyId,
				})
			);
		}
	}, [currencyId]);
	useEffect(() => {
		if (currencyId) {
			dispatch(
				getLeaderBoardDetails({
					tournamentId,
					currencyId,
					page,
					perPage,
				})
			);
		}
	}, [currencyId]);
	useEffect(() => {
		if (defaultCurrencyId) {
			if (isLoggedIn) {
				dispatch(
					getTournamentTransactionsDetails({
						tournamentId,
						currencyId: currencyId || defaultCurrencyId,
					})
				);
			}
		}
	}, [defaultCurrencyId, currencyId]);
	useEffect(() => {
		if (allCurrencies?.length) {
			setCurrencyId(allCurrencies?.[0]?.id);
		}
	}, [allCurrencies]);

	const weekday = [
		'Sunday',
		'Monday',
		'Tuesday',
		'Wednesday',
		'Thursday',
		'Friday',
		'Saturday',
	];

	return {
		tournamentDetails,
		showModal,
		id,
		userDetails,
		selectedLanguageCode,
		languageData,
		navigate,
		weekday,
		leaderBoardData,
		currencyId,
		setCurrencyId,
	};
};

export default useTournamentsPage;
