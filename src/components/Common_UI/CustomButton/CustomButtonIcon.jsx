import React from 'react';
import './CustomButtonStyle.scss';
import { IconButton } from '@mui/material';

const CustomButtonIcon = ({
	type = 'button',
	buttonType,
	className,
	children,
	disabled,
	onClick,
	loading,
	component,
	disableRipple = false,
}) => {
	switch (buttonType) {
		case 'primary': {
			return (
				<IconButton
					type={type}
					className={`${className} icon-base-btn icon-primary-btn`}
					disabled={disabled}
					onClick={onClick}
          loading={loading}
          component={component}
					disableRipple={disableRipple}
				>
					{children}
				</IconButton>
			);
		}

		case 'secondary': {
			return (
				<IconButton
					type={type}
					className={`${className} icon-base-btn icon-secondary-btn`}
					disabled={disabled}
					onClick={onClick}
          loading={loading}
          component={component}
					disableRipple={disableRipple}
				>
					{children}
				</IconButton>
			);
		}

		case 'tertiary': {
			return (
				<IconButton
					type={type}
					className={`${className} icon-base-btn icon-tertiary-btn`}
					disabled={disabled}
					onClick={onClick}
          loading={loading}
          component={component}
					disableRipple={disableRipple}
				>
					{children}
				</IconButton>
			);
		}
		
		case 'outlineButton': {
			return (
				<IconButton
					type={type}
					className={`${className} icon-base-btn icon-tertiary-btn`}
					disabled={disabled}
					onClick={onClick}
          loading={loading}
          component={component}
					disableRipple={disableRipple}
				>
					{children}
				</IconButton>
			);
		}

		default: {
			return (
				<IconButton
					type={type}
					className={`${className} icon-base-btn icon-default-btn`}
					disabled={disabled}
					onClick={onClick}
          loading={loading}
          component={component}
					disableRipple={disableRipple}
				>
					{children}
				</IconButton>
			);
		}
	}
};

export default CustomButtonIcon;
