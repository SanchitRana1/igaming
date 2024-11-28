import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SearchIconIcon } from 'components/ui-kit/Icons/iconComponents/SearchIconIcon';
import { setSearchGame } from 'redux-thunk/redux/slices/lobby.slice';
import { CASINO_TABS } from 'constants/index';
import { useDebounce } from 'react-use';
// import { useTranslation } from 'react-i18next';

const SearchBar = ({ searchVal, setSearchVal }) => {
  const dispatch = useDispatch();
  // const { t } = useTranslation();
  // const [searchVal, setSearchVal] = useState('');
  const { searchGame, tab } = useSelector(
    (state) => state?.lobby
  );

  const handleSearchGame = (e) => {
    setSearchVal(e?.target?.value);
  };

  const placeholderText = useMemo(() => {
    if (tab === CASINO_TABS.LOBBY || tab === CASINO_TABS.ORIGINALS) {
      return 'Search your Game'
    }
    if (tab === CASINO_TABS.FAVOURITE) {
      return 'Search your favorites'
    }
    return `Search ${tab}`
  }, [tab])

  useDebounce(
    () => {
      dispatch(setSearchGame(searchVal));
    },
    1000,
    [searchVal]
  );

  const searchCancelHandler = () => {
    setSearchVal('');
  };

  return (
    <section
      className="casino-search"
    >
      <div className="casino-search-content">
        <input
          type="text"
          className="form-control shadow-none"
          id="casinoSearch"
          placeholder={placeholderText}
          value={searchVal}
          onChange={(e) => handleSearchGame(e)}
        />
        <SearchIconIcon className="search-icon" />
        {searchGame?.length > 0 && (
          <button
            aria-label="search button"
            type="button"
            className="btn-close shadow-none"
            onClick={() => searchCancelHandler()}
          />
        )}
      </div>
    </section>
  );
};

export default React.memo(SearchBar);
