/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/react-in-jsx-scope */
import { useSelector } from 'react-redux';
import currencyList from 'assets/json/currency.json';
import { getPrecision } from 'utils/helperFunctions.utils';
import './CurrencyDropdown.scss';

const CurrencyDropdown = () => {
	const { selectedWallet } = useSelector((state) => state.user);
	const { allCurrencies } = useSelector((state) => state.gameSetting);
	const allCurencyObj = {};
	const updatedCurrencyList = {};

	if (allCurrencies && allCurrencies && allCurrencies.length > 0) {
		allCurrencies.forEach((element) => {
			allCurencyObj[element.code.toLowerCase()] = element.id;
		});
		Object.keys(currencyList).forEach((key) => {
			if (allCurencyObj[key]) {
				updatedCurrencyList[key] = currencyList[key];
			}
		});
	}

	return (
		<>
			{selectedWallet
				? `€${getPrecision(parseFloat(selectedWallet.amount), 2).toFixed(2)}`
				: '€0.00'}
		</>
	);
};

export default CurrencyDropdown;
