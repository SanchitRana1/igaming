import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import TabsWrapper from './style';

function samePageLinkNavigation(event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  ) {
    return false;
  }
  return true;
}

function LinkTab({ selected, ...props }) {
  return (
    <Tab
      component="a"
      onClick={(event) => {
        if (samePageLinkNavigation(event)) {
          event.preventDefault();
        }
      }}
      aria-current={selected ? 'page' : undefined}
      {...props}
    />
  );
}

LinkTab.propTypes = {
  selected: PropTypes.bool,
};

LinkTab.defaultProps = {
  selected: false,
};

const CustomButtonTabs = ({
  tabs,
  onChange,
  useButtonTabs,
  allowScrollButtonsMobile,
  defaultValue,
  disabled,
  iconPosition = 'start',
  orientation = 'horizontal',
  className,
  variant = 'scrollable',
  tabsSubContent,
}) => {
  const [value, setValue] = React.useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    if (onChange) {
      onChange(event, newValue);
    }
  };

  return (
    <TabsWrapper className={`tabs-wrapper ${className}`}>
      <Box className="tabs-box">
        <Box className="tabs-nav-box">
          <Tabs
            value={value}
            onChange={handleChange}
            variant={variant}
            scrollButtons
            allowScrollButtonsMobile={allowScrollButtonsMobile}
            aria-label="scrollable tabs"
            orientation={orientation}
            // className='disabled'
          >
            {tabs.map((tab, index) =>
              useButtonTabs ? (
                <Tab
                  key={`${tab.label}-${index}`}
                  label={tab.label}
                  value={tab.value || index}
                  icon={tab.icon}
                  className="disabled"
                  disabled={disabled}
                  iconPosition={iconPosition}
                  {...tab.props}
                />
              ) : (
                <LinkTab
                  key={tab.label}
                  label={tab.label}
                  value={tab.value || index}
                  icon={tab.icon}
                  href={tab.href}
                  className="disabled"
                  selected={value === tab?.value || index}
                  disabled={disabled}
                  iconPosition={iconPosition}
                  {...tab.props}
                />
              )
            )}
          </Tabs>

          {tabsSubContent && <Box className="tabs-sub-content-box">{tabsSubContent}</Box>}
        </Box>
      </Box>
    </TabsWrapper>
  );
};

CustomButtonTabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
      props: PropTypes.shape({}),
    })
  ).isRequired,
  onChange: PropTypes.func,
  useButtonTabs: PropTypes.bool,
  allowScrollButtonsMobile: PropTypes.bool,
  defaultValue: PropTypes.number,
  disabled: PropTypes.bool,
  iconPosition: PropTypes.string,
  orientation: PropTypes.string,
  className: PropTypes.string,
  variant: PropTypes.string,
};

CustomButtonTabs.defaultProps = {
  onChange: null,
  useButtonTabs: false,
  allowScrollButtonsMobile: true,
  defaultValue: 0,
  disabled: false,
  iconPosition: 'start',
  orientation: 'horizontal',
  className: '',
  variant: 'scrollable',
};

export default CustomButtonTabs;
