/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getBonusDetailsStart } from 'redux-thunk/thunk/bonus.thunk';

const usePromotionsPage = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	// const { t } = useTranslation()
	const { bonusId, bonusType } = useParams();
	useEffect(() => {
		dispatch(getBonusDetailsStart({ bonusId, bonusType }));
	}, []);
	const { selectedLanguageCode } = useSelector((state) => state.language);
	const { bonusDetails } = useSelector((state) => state.bonus);
	const { userDetails } = useSelector((state) => state.user);
	const { languageData } = useSelector((state) => state.language);
	const [showModal, setShowModal] = useState(false);
	const weekday = [
		'Sunday',
		'Monday',
		'Tuesday',
		'Wednesday',
		'Thursday',
		'Friday',
		'Saturday',
	];

	const bonusDetail = bonusDetails?.bonus;
	return {
		bonusDetail,
		bonusId,
		showModal,
		userDetails,
		selectedLanguageCode,
		languageData,
		navigate,
		weekday,
	};
};

export default usePromotionsPage;
