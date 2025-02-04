import React from 'react';
import { AccordionDetails, Button } from '@mui/material';
import Match from './Match';

const Matches = ({ matches, i18n }) => (
  <AccordionDetails>
    {matches?.length ? matches.map((match) => <Match match={match} i18n={i18n} />) : 'Matches not Found'}
    <Button className="load-more-btn">Load More (5)</Button>
  </AccordionDetails>
);

export default Matches;
