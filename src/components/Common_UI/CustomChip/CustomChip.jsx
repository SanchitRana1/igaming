import React from 'react';
import PropTypes from 'prop-types';
import ChipWrapper from './style';
import CloseXIcon from '../../../assets/icons/Close-X';

const chipClassMap = {
  primary: 'primary-chip',
  secondary: 'secondary-chip',
  tertiary: 'tertiary-chip',
  quaternary: 'quaternary-chip',
  textChip: 'text-chip',
  outlineChip: 'outline-chip',
  default: 'default-chip',
};

const CustomChip = ({
  chipType,
  label,
  avatar,
  icon,
  onClick,
  onDelete,
  deleteIcon = <CloseXIcon />,
  component,
  href,
  clickable,
  sx,
  className,
}) => {
  const chipClass = chipClassMap[chipType] || chipClassMap.default;

  return (
    <ChipWrapper
      label={label}
      avatar={avatar}
      icon={icon}
      onClick={onClick}
      onDelete={onDelete}
      deleteIcon={deleteIcon}
      component={component}
      href={href}
      clickable={clickable}
      sx={sx}
      className={`${className} chip ${chipClass}`.trim()}
    />
  );
};

CustomChip.propTypes = {
  chipType: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'quaternary', 'textChip', 'outlineChip', 'default']),
  label: PropTypes.string.isRequired,
  avatar: PropTypes.node,
  icon: PropTypes.node,
  onClick: PropTypes.func,
  onDelete: PropTypes.func,
  deleteIcon: PropTypes.node,
  component: PropTypes.elementType,
  href: PropTypes.string,
  clickable: PropTypes.bool,
  sx: PropTypes.node,
  className: PropTypes.string,
};

CustomChip.defaultProps = {
  chipType: 'default',
  avatar: null,
  icon: null,
  onClick: undefined,
  onDelete: undefined,
  deleteIcon: null,
  component: null,
  href: undefined,
  clickable: false,
  sx: null,
  className: '',
};

export default CustomChip;
