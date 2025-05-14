import React from 'react';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';
import LiveMatches from '../Home/LiveMatches';
import BetsTableSection from '../../Casino/BetsTableSection';

const index = () => {
  //   const dispatch = useDispatch();
  //   const { sportId, tournamentId } = useParams();
  console.log('');
  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <LiveMatches />
      <BetsTableSection />
    </SportsbookOddsWrapper>
  );
};

export default index;
