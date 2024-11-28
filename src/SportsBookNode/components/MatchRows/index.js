import React from "react";

import { useSelector } from "react-redux";
import { Grid, Grow } from "@mui/material";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useNavigate, useParams } from "react-router-dom";

import useStyles from "./MatchRows.style";
import MatchHeader from "../MatchCard/MatchHeader";
import { getName } from "../../utils/common/functions";
import MatchContent from "../MatchCard/MatchContent";
import MatchMarket from "../MatchCard/MatchMarket";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes";
import MatchRowHeader from "./MatchRowHeader";
import MatchRowContent from "./MatchRowContent";
import MatchMarketRow from "./MatchMarketRow";

const MatchRows = ({
  match,
  selectedSportId,
  handleOtherMarketOpen,
  openMarkets,
  matchType
}) => {
  const params = useParams();
  const paramSportId = params?.sportId;
  const navigate = useNavigate();
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  const xl = matchType === "top" && paramSportId === "home" ? 6 : 4;
  const lg = matchType === "top" && paramSportId === "home" ? 12 : 6;
  return (
    <Grow unmountOnExit in>
        <Grid md={12}
        lg={12}
        xl={12}        
        item
      
        >
      <Accordion
       defaultExpanded
      >

<AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
          className={classes.headerWrap}
        >



<MatchRowHeader
            location={getName(match?.country?.countryName, language)}
            league={getName(match?.tournament?.tournamentName, language)}
            match={match}
          />

   

</AccordionSummary>

        
<AccordionDetails   onClick={(e) => {
          e.stopPropagation();
          navigate(
            `${SPORTBOOK_ROUTES.EXTRAMARKET 
              }?matchId=${ 
              match?.matchId 
              }&sportId=${ 
              match?.sportId 
              }&isLive=${ 
              match?.isLive 
              }&providerMatchId=${ 
              match?.providerMatchId 
              }&feedProvider=${ 
              match?.feedProvider}`,
            {
              state: {
                data: {
                  ...match
                }
              }
            }
          );
        }} 
        className={classes.rowDataContainer}
        >
         <Grid className={classes.matchContentWrapper}>
         <MatchRowContent match={match} sportId={selectedSportId} />
         </Grid>
         <Grid className={classes.matchMarketWrapper}>
          <MatchMarketRow
            match={match}
            selectedSportId={selectedSportId}
            handleOtherMarketOpen={handleOtherMarketOpen}
            openMarkets={openMarkets}
          />
          </Grid>
         </AccordionDetails>
      </Accordion>
      </Grid>
    </Grow>
  );
}

export default React.memo(MatchRows);
