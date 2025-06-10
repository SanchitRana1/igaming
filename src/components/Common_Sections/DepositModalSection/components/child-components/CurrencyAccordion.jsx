import { Grid } from '@mui/material';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CardDepositMethod from './CardDepositMethod';

const CurrencyAccordion = ({ solutionList, isLoading, setSelectedSolutionId }) => (
  <CustomAccordion
    panelId="solutionlist-panelId"
    titleText="Recommended"
    count={solutionList?.length || 0}
    accordionContent={
      <Grid container spacing={0.5}>
        {isLoading ? (
          <Grid item xs={12}>
            Loading...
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

export default CurrencyAccordion;
