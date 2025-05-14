import React from 'react';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';
import BetsTableSection from '../../Casino/BetsTableSection';
import Prematches from '../Home/Prematches';

const index = () => {
  //   const dispatch = useDispatch();
  //   const { sportId, tournamentId } = useParams();
  console.log('');
  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Prematches />
      <BetsTableSection />
    </SportsbookOddsWrapper>
  );
};

export default index;
