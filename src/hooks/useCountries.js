import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCountriesStart } from '../redux-saga/countries/countries.redux';

const useCountries = () => {
  const countriesList = useSelector((state) => state.countries.countriesList);
  const dispatch = useDispatch();

  useEffect(() => {
    if (countriesList.length === 0) {
      dispatch(getCountriesStart());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ dispatch ]);

  return countriesList;
};

export default useCountries;
