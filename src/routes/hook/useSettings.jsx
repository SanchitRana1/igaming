import { useSelector } from 'react-redux';

const useSettings = () => {
	const { settingData } = useSelector((state) => state.general);

	const isGranted = (module) => {
		if (settingData[module]) {
			return true;
		}
		return false;
	};
	return { isGranted };
};

export default useSettings;
