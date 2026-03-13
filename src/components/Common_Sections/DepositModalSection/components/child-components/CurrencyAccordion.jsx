import { Grid } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CardDepositMethod from './CardDepositMethod';
import ThreeDotLoader from '../../../../layout/Loader/ThreeDotLoader';

const CurrencyAccordion = ({ solutionList, isLoading, setSelectedSolutionId }) => {
  const [expandedPanels, setExpandedPanels] = useState(true);
  const { t } = useTranslation();

  return (
    <CustomAccordion
      panelId="solutionlist-panelId"
      titleText={t('recommended')}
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
              <Grid
                item
                sm={4}
                us={6}
                key={index}
                onClick={() => {
                  // If this is the PAB bank transfer option, open support chat instead of redirecting
                  // if (event?.id === 'bank-transfer-pab') {
                  //   try {
                  //     if (typeof window !== 'undefined' && typeof window.Intercom === 'function') {
                  //       window.Intercom('show');
                  //     } else {
                  //       // Intercom not available: fallback is intentionally a no-op to avoid side effects
                  //     }
                  //   } catch (err) {
                  //     // swallow errors to avoid breaking UI
                  //   }
                  //   return;
                  // }

                  if (event?.redirectUrl) {
                    window.open(event.redirectUrl, '_blank');
                    return;
                  }
                  setSelectedSolutionId(event.id);
                }}
              >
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
