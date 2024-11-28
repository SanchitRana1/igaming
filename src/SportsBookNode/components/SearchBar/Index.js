import React from "react";

import { useTranslation } from "react-i18next";
import { Grid } from "@mui/material";

import { SearchIconIcon } from "components/ui-kit/Icons/iconComponents/SearchIconIcon";
import useStyle from "./SearchBar.style";

const SearchBar = ({
  handleChangeSearch,
  handleCloseSearch,
  searchName,
  // setSearchName
}) => {
  const classes = useStyle();
  const { t } = useTranslation();

  return (
    <Grid
      xs={12}
      lg={12}
      item
      className={classes.sportsSearchWrap}
      spacing={1}
    >
      <section
        className="casino-search"
      >
        <div className="casino-search-content">
          <input
            type="text"
            className="form-control shadow-none"
            id="casinoSearch"
            placeholder={t("SPORTSEVENTS.SEARCH_YOUR_EVENT")}
            value={searchName}
            onChange={handleChangeSearch}
          />
          <SearchIconIcon className="search-icon" />
          {searchName?.length > 0 && (
            <button
              aria-label="search button"
              type="button"
              className="btn-close shadow-none"
              onClick={handleCloseSearch}
            />
          )}
        </div>
      </section>
    </Grid>
  );
};

export default SearchBar;
