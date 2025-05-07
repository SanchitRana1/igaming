import { Box } from '@mui/material';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeEventsSocket, getTopSportMatchesStart } from '../../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from './Matches';
// import SportsbookSlider from '../../SportsbookSlider/SportsbookSlider';
// import BonusSlider from '../../BonusSlider/BonusSlider';
// import FeaturedParlaysSlider from '../../FeaturedParlaysSlider/FeaturedParlaysSlider';
// import { AmericanFootballIcon, BaseballIcon, BoxingIcon, GolfIcon, IceHockeyIcon, LOLIcon, MartialArtsIcon, MotorsportsIcon, SoccerIcon, TennisIcon } from '../../../../assets/icons';

// const soccerSportsbookSliderData = {
//   headingIcon: <SoccerIcon />,
//   headingName: 'Soccer',
// };

// const baseballSportsbookSliderData = {
//   headingIcon: <BaseballIcon />,
//   headingName: 'Baseball',
//   labelName: 'Top Matches',
// };

// const americanFootballSportsbookSliderData = {
//   headingIcon: <AmericanFootballIcon />,
//   headingName: 'American Football',
//   labelName: 'Top Matches',
// };

// const tennisSportsbookSliderData = {
//   headingIcon: <TennisIcon />,
//   headingName: 'Tennis',
//   labelName: 'Top Matches',
// };

// const golfSportsbookSliderData = {
//   headingIcon: <GolfIcon />,
//   headingName: 'Golf',
//   labelName: 'Top Matches',
// };

// const iceHockeySportsbookSliderData = {
//   headingIcon: <IceHockeyIcon />,
//   headingName: 'Ice Hockey',
//   labelName: 'Top Matches',
// };

// const martialArtsSportsbookSliderData = {
//   headingIcon: <MartialArtsIcon />,
//   headingName: 'Martial Arts',
//   labelName: 'Top Matches',
// };

// const boxingSportsbookSliderData = {
//   headingIcon: <BoxingIcon />,
//   headingName: 'Boxing',
//   labelName: 'Top Matches',
// };

// const motorsportsSportsbookSliderData = {
//   headingIcon: <MotorsportsIcon />,
//   headingName: 'Motorsports',
//   labelName: 'Top Matches',
// };

// const leagueOfLegendsSportsbookSliderData = {
//   headingIcon: <LOLIcon />,
//   headingName: 'League Of Legends',
//   labelName: 'Top Matches',
// };

// const featuredParlaysSliderData = {
//   headingName: 'Featured Parlays',
// };

const TopSportMatches = ({ matchesRef, location }) => {
  const dispatch = useDispatch();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);

  useEffect(() => {
    dispatch(getTopSportMatchesStart({ isLive: isLiveMatches }));
    matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [dispatch, location.pathname, matchesRef, isLiveMatches]);

  return (
    <Box>
      <Matches />
      {/* <SportsbookSlider
        headingIcon={soccerSportsbookSliderData.headingIcon}
        headingName={soccerSportsbookSliderData.headingName}
      />

      <BonusSlider />

      <SportsbookSlider
        headingIcon={baseballSportsbookSliderData.headingIcon}
        headingName={baseballSportsbookSliderData.headingName}
        labelName={baseballSportsbookSliderData.labelName}
      />

      <FeaturedParlaysSlider headingName={featuredParlaysSliderData.headingName} />

      <SportsbookSlider
        headingIcon={americanFootballSportsbookSliderData.headingIcon}
        headingName={americanFootballSportsbookSliderData.headingName}
        labelName={americanFootballSportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={tennisSportsbookSliderData.headingIcon}
        headingName={tennisSportsbookSliderData.headingName}
        labelName={tennisSportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={golfSportsbookSliderData.headingIcon}
        headingName={golfSportsbookSliderData.headingName}
        labelName={golfSportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={iceHockeySportsbookSliderData.headingIcon}
        headingName={iceHockeySportsbookSliderData.headingName}
        labelName={iceHockeySportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={martialArtsSportsbookSliderData.headingIcon}
        headingName={martialArtsSportsbookSliderData.headingName}
        labelName={martialArtsSportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={boxingSportsbookSliderData.headingIcon}
        headingName={boxingSportsbookSliderData.headingName}
        labelName={boxingSportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={motorsportsSportsbookSliderData.headingIcon}
        headingName={motorsportsSportsbookSliderData.headingName}
        labelName={motorsportsSportsbookSliderData.labelName}
      />

      <SportsbookSlider
        headingIcon={leagueOfLegendsSportsbookSliderData.headingIcon}
        headingName={leagueOfLegendsSportsbookSliderData.headingName}
        labelName={leagueOfLegendsSportsbookSliderData.labelName}
      /> */}
    </Box>
  );
};

export default TopSportMatches;
