import React from "react";

const LocationFlag = ({ locationId }) => locationId ? (
    <div
      // eslint-disable-next-line react/no-unknown-property
      country={`flag_${  locationId === 250 ? 248 : locationId}`}
      className="flag"
     />
  ) : (
    <img src="/images/sportsbook/world-flag.png" alt="League Icon" />
  );

export default LocationFlag;
