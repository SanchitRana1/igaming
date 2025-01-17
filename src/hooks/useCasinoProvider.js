import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCasinoProviderStart } from '../redux-saga/casino/casinoProvider/casinoProvider.redux';

const useCasinoProvider = () => {
  const providers = useSelector((state) => state.casino.casinoProvider.providers);
  const dispatch = useDispatch();
  useEffect(() => {
    if (providers.length === 0) {
      dispatch(getCasinoProviderStart());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ dispatch ]);

  return providers;
};

export default useCasinoProvider;
