/* eslint-disable array-bracket-spacing */
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { navigateTo } from '../../../redux-saga/UI/UI.redux';
import { setSearchFieldText } from '../../../redux-saga/globalSearch/globalSearch.redux';

const NavigateToPath = () => {
  const navigatePath = useSelector((state) => state.UI.navigatePath);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (navigatePath) {
      navigate(navigatePath);
    }
    dispatch(navigateTo(''));
    dispatch(setSearchFieldText(''));
  }, [navigate, navigatePath, dispatch]);
};

export default NavigateToPath;
