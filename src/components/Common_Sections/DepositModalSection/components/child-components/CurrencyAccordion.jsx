import React, { useState } from 'react';
import { Grid } from '@mui/material';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CardDepositMethod from './CardDepositMethod';

const panels = [
  {
    id: 'panel1',
    title: 'Recommend',
    count: 3,
    content: (
      <Grid container spacing={0.5}>
        {[...Array(3)].map((_, index) => (
          <Grid item sm={4} xs={6} us={6} key={index}>
            <CardDepositMethod />
          </Grid>
        ))}
      </Grid>
    ),
  },
  {
    id: 'panel2',
    title: 'UPI',
    count: 4,
    content: (
      <Grid container spacing={0.5}>
        {[...Array(4)].map((_, index) => (
          <Grid item sm={4} xs={6} us={6} key={index}>
            <CardDepositMethod />
          </Grid>
        ))}
      </Grid>
    ),
  },
  {
    id: 'panel3',
    title: 'QR',
    count: 5,
    content: (
      <Grid container spacing={0.5}>
        {[...Array(5)].map((_, index) => (
          <Grid item sm={4} xs={6} us={6} key={index}>
            <CardDepositMethod />
          </Grid>
        ))}
      </Grid>
    ),
  },
];

const CurrencyAccordion = () => {
  const [expandedPanels, setExpandedPanels] = useState({ panel1: true });

  const handleChange = (panelId) => (_, isExpanded) =>
    setExpandedPanels((prev) => ({ ...prev, [panelId]: isExpanded }));

  return panels.map((panel) => (
    <CustomAccordion
      key={panel.id}
      panelId={panel.id}
      titleText={panel.title}
      accordionContent={panel.content}
      expanded={!!expandedPanels[panel.id]}
      onChange={handleChange(panel.id)}
      count={panel.count}
    />
  ));
};

export default CurrencyAccordion;
