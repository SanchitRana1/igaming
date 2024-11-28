import React from "react";

import { useSelector } from "react-redux";
import { isMobile } from "react-device-detect";
import { createSelector } from "@reduxjs/toolkit";

import Sport from "../../../components/sport/index";

const fetchSport = (sports) => {
  if (isMobile) return sports.slice(0, 2);
  return sports.slice(0, 14);
};

const HighlightSports = ({ setMenuOpen }) => {
  const selectorSportsList = createSelector(
    (state) => state.sportbook.filters.sports,
    fetchSport
  );

  const sportsList = useSelector(selectorSportsList);
  const selectedSportId = useSelector(
    (state) => state.sportbook.filters.selectedSportId
  );

  return (
    sportsList?.length
      ? sportsList?.map((item) => (
        <Sport
          sport={item}
          selectedSportId={selectedSportId}
          key={item.sportId}
          setMenuOpen={setMenuOpen}
          lazyLoadImg
        />
      ))
      : null
  );
};

export default HighlightSports;
