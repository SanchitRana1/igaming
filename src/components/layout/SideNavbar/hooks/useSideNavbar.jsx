import { useNavigate } from 'react-router-dom';
import { ROUTE_PATHS, SPORT_ROUTES } from '@routes/routesPath';

const useSideNavbar = () => {
  const navigate = useNavigate();

  const handleCasinoRedirection = () => {
    navigate(ROUTE_PATHS.CASINO);
  };

  const handleSportRedirection = () => {
    navigate(SPORT_ROUTES.SPORTSBOOK_HOME);
  };

  return {
    handleCasinoRedirection,
    handleSportRedirection,
  };
};

export default useSideNavbar;
