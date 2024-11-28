import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllTournament } from 'redux-thunk/thunk/tournament.thunk';

const useTournaments = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { tournamentData } = useSelector((state) => state.tournament);
  // const allBonus = bonusData?.allBonus?.bonus;
  const { languageData } = useSelector((state) => state.language);
  const { settingData } = useSelector((state) => state.general);
  const bannerUrl = settingData?.settings?.[0]?.value;
  const [limit, setLimit] = useState(8);
  useEffect(() => {
    // dispatch(getAllTournament());
  }, []);

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return {
    tournamentData,
    limit,
    languageData,
    bannerUrl,
    setLimit,
    navigate,
    capitalize,
  };
};

export default useTournaments;
