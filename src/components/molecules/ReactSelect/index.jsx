/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import Select from 'react-select';

export const ReactSelect = (props) => {
  const colourStyles = {
    control: (styles, state) => ({
      ...styles,
      backgroundColor: '#121C27',
      borderColor: state.isFocused ? 'rgb(255, 255, 193)' : '#223244',
      height: '56px',
      '&:hover': {
        borderColor: state.isFocused ? 'rgb(255, 255, 193)' : '#223244'
      }
    }),
    singleValue: styles => ({
      ...styles,
      color: '#FFFFFF'
    }),
    input: styles => ({
      ...styles,
      color: '#FFFFFF'
    }),
    option: (styles, state) => ({
      ...styles,
      // backgroundColor: '#121C27',
      color: 'white',
      borderColor: '#121C27',
      backgroundColor: state.isFocused || state.isSelected ? 'grey' : '#121C27'
    }),
    menu: (styles) => ({ ...styles, backgroundColor: '#121C27' }),
    multiValue: (styles) => ({
      ...styles,
      backgroundColor: '#0096b0',
    }),
    clearIndicator: styles => ({
      ...styles,
      color: '#FFFFFF'
    }),
  };
  return <Select {...props} styles={colourStyles} />;
};
