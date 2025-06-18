import { Grid } from '@mui/material';
import { useState } from 'react';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CardDepositMethod from './CardDepositMethod';
import ThreeDotLoader from '../../../../layout/Loader/ThreeDotLoader';

const CurrencyAccordion = ({ solutionList, isLoading, setSelectedSolutionId }) => {
  const [expandedPanels, setExpandedPanels] = useState(true);

  return (
    <CustomAccordion
      panelId="solutionlist-panelId"
      titleText="Recommended"
      count={solutionList?.length || 0}
      onChange={() => setExpandedPanels(!expandedPanels)}
      expanded={expandedPanels}
      accordionContent={
        <Grid container spacing={0.5}>
          {isLoading ? (
            <Grid item xs={12}>
              <ThreeDotLoader />
            </Grid>
          ) : (
            solutionList?.map((event, index) => (
              <Grid item sm={4} xs={6} key={index} onClick={() => setSelectedSolutionId(event.id)}>
                <CardDepositMethod event={event} />
              </Grid>
            ))
          )}
        </Grid>
      }
    />
  );
};

export default CurrencyAccordion;
