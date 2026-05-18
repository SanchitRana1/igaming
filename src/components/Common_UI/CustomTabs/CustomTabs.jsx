import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { motion } from 'framer-motion';
import { Typography } from '@mui/material';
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

const CustomTabPanel = ({ children, value, index, ...other }) => (
  <Box
    className="custom-tab-panel"
    role="tabpanel"
    hidden={value !== index}
    id={`tabpanel-${index}`}
    aria-labelledby={`tab-${index}`}
    {...other}
  >
    {value === index && (
      <motion.div
        initial={{
          scale: 0.9,
          opacity: 0,
          y: -30,
          transformOrigin: 'center top',
        }}
        animate={{
          scale: 1,
          opacity: 1,
          y: 0,
          transformOrigin: 'center top',
        }}
        exit={{
          scale: 1,
          opacity: 0,
          y: 30,
          transformOrigin: 'center top',
        }}
        transition={{
          duration: 0.75,
          type: 'spring',
          bounce: 0.5,
        }}
      >
        {children}
      </motion.div>
    )}
  </Box>
);

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  value: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
};

CustomTabPanel.defaultProps = {
  children: null,
};

const CustomTabs = ({
  tabs,
  onChange,
  useButtonTabs,
  tabPanels,
  scrollButtons = false,
  allowScrollButtonsMobile = false,
  defaultValue,
  value: controlledValue,
  disabled,
  iconPosition = 'start',
  orientation = 'horizontal',
  className,
  variant = 'scrollable',
  tabsSubContent,
}) => {
  const [value, setValue] = React.useState(defaultValue);
  const currentValue = controlledValue !== undefined ? controlledValue : value;

  useEffect(() => {
    if (controlledValue === undefined) {
      setValue(defaultValue);
    }
  }, [defaultValue, controlledValue]);

  const handleChange = (event, newValue) => {
    if (controlledValue === undefined) {
      setValue(newValue);
    }
    if (onChange) {
      onChange(event, newValue);
    }
  };

  return (
    <TabsWrapper className={`tabs-wrapper ${className}`}>
      <Box className="tabs-box">
        <Box className="tabs-nav-box">
          <Tabs
            value={currentValue}
            onChange={handleChange}
            variant={variant}
            scrollButtons={scrollButtons}
            allowScrollButtonsMobile={allowScrollButtonsMobile}
            aria-label="scrollable tabs"
            orientation={orientation}
          >
            {tabs?.map((tab, index) =>
              useButtonTabs ? (
                <Tab
                  key={`${tab.label}-${index}`}
                  label={
                    <Typography component="span" className="label-text">
                      {tab.label}
                    </Typography>
                  }
                  icon={
                    tab.icon && (
                      <Box component="span" className="icon-box">
                        {tab.icon}{' '}
                        {tab?.count ? (
                          <Typography component="span" className="count-chip">
                            {tab?.count}
                          </Typography>
                        ) : (
                          ''
                        )}
                      </Box>
                    )
                  }
                  value={tab.value || index}
                  disabled={disabled || tab.disabled}
                  iconPosition={iconPosition}
                  {...tab.props}
                />
              ) : (
                <LinkTab
                  key={`${tab.label}-${index}`}
                  label={
                    <Typography component="span" className="label-text">
                      {tab.label}
                    </Typography>
                  }
                  icon={
                    tab.icon && (
                      <Box component="span" className="icon-box">
                        {tab.icon}{' '}
                        {tab?.count ? (
                          <Typography component="span" className="count-chip">
                            {tab?.count}
                          </Typography>
                        ) : (
                          ''
                        )}
                      </Box>
                    )
                  }
                  value={tab.value || index}
                  href={tab.href}
                  selected={currentValue === tab?.value || index}
                  disabled={disabled}
                  iconPosition={iconPosition}
                  {...tab.props}
                />
              )
            )}
          </Tabs>

          {tabsSubContent && <Box className="tabs-sub-content-box">{tabsSubContent}</Box>}
        </Box>

        {tabPanels &&
          tabPanels?.map((panel, index) => (
            <CustomTabPanel
              key={`custom-panel-${panel.content}-${index}`}
              value={currentValue}
              index={panel?.value || index}
            >
              {panel.content}
            </CustomTabPanel>
          ))}
      </Box>
    </TabsWrapper>
  );
};

CustomTabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
      props: PropTypes.shape({}),
    })
  ).isRequired,
  onChange: PropTypes.func,
  useButtonTabs: PropTypes.bool,
  tabPanels: PropTypes.arrayOf(
    PropTypes.shape({
      content: PropTypes.node.isRequired,
    })
  ),
  allowScrollButtonsMobile: PropTypes.bool,
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

CustomTabs.defaultProps = {
  onChange: null,
  useButtonTabs: false,
  tabPanels: null,
  allowScrollButtonsMobile: true,
  defaultValue: 0,
  value: undefined,
};

export default CustomTabs;
