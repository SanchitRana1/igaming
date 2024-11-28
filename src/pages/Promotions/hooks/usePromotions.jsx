import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllBonus } from 'redux-thunk/thunk/bonus.thunk';

const usePromotions = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { language } = useSelector((state) => state.auth);
	const bonusData = useSelector((state) => state.bonus);
	const allBonus = bonusData?.allBonus?.bonus;
	const { languageData } = useSelector((state) => state.language);
	const { settingData } = useSelector((state) => state.general);
	const bannerUrl = settingData?.settings?.[0]?.value;
	const [limit, setLimit] = useState(8);
	useEffect(() => {
		dispatch(getAllBonus());
	}, []);

	const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

	return {
		allBonus,
		limit,
		languageData,
		bannerUrl,
		language,
		setLimit,
		navigate,
		capitalize,
	};
};

export default usePromotions;
