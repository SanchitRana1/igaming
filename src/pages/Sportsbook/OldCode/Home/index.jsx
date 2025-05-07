import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import TournamentMatches from './TournamentMatches';
import TopSportMatches from './TopSportMatches';
import Search from '../Search';

const Home = () => {
  const isTournamentSelected = useSelector((state) => state.sportsbook.tournament.isTournamentSelected);
  const matchesRef = useRef();
  const location = useLocation();

  return (
    <>
      <span ref={matchesRef} />
      {/* <SportsbookNavbar /> */}

      {location.pathname === '/sportsbook/search' ? (
        <Search />
      ) : isTournamentSelected ? (
        <TournamentMatches matchesRef={matchesRef} />
      ) : (
        <TopSportMatches matchesRef={matchesRef} location={location} />
      )}
      <Search />
    </>
  );
};

export default Home;
