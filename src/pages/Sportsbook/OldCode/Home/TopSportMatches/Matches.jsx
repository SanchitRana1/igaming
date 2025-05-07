import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
// import BonusSlider from '../../BonusSlider/BonusSlider';
import TopSportMatchLoader from './TopSportMatchLoader';
import TopMatch from './TopMatch';
import Match from '../../../Home/Matches/Match';

const Matches = () => {
  const { topSportMatches, topSportMatchesLoading } = useSelector((state) => state.sportsbook.matches);

  return topSportMatchesLoading ? (
    <TopSportMatchLoader />
  ) : topSportMatches?.length ? (
    topSportMatches.map((sport, index) => {
      if (!sport.matches.length) {
        return null;
      }
      if (index === 0 || topSportMatches.length === 1) {
        return (
          <Fragment key={sport?.sportId}>
            <Match match={sport} />

            {/* <BonusSlider /> */}
          </Fragment>
        );
      }
      return <TopMatch key={sport?.sportId} sport={sport} />;
    })
  ) : null;
};

export default Matches;
