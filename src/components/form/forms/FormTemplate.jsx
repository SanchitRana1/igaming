/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-nested-ternary */
import React from 'react';
import { Grid, Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { FaSpinner } from 'react-icons/fa';
import { IoIosSend } from 'react-icons/io';
import PropTypes from 'prop-types';
import FormikControl from '../form-elements/FormikControl';

const FormTemplate = ({
	formik,
	formTitle,
	fields,
	submitTitle = 'Submit',
	isEdit = false,
	editTitle = 'Update',
	submittingText = 'Submitting',
	updatingText = 'Updating',
	containerClass,
	titleClass,
	rowFieldClass,
	containerCols,
	fieldCols,
}) => (
	<form onSubmit={formik.handleSubmit}>
		<Grid container className={containerClass} {...containerCols}>
			<Grid item className={titleClass}>
				<Typography variant="h4" align="center" fontWeight="bold">
					{formTitle}
				</Typography>
			</Grid>
			<Grid>
				{fields?.map((field) => (
					<Grid
						item
						key={field.name}
						className={rowFieldClass}
						sx={{ ...field.containerStyles }}
						{...fieldCols}
						{...field}
					>
						{FormikControl(field, formik)}
					</Grid>
				))}
			</Grid>
			<Grid item>
				<LoadingButton
					loading={formik.isSubmitting}
					type="submit"
					disabled={formik.isSubmitting}
					loadingPosition="end"
					endIcon={formik.isSubmitting ? <FaSpinner /> : <IoIosSend />}
					variant="contained"
				>
					{isEdit
						? formik.isSubmitting
							? updatingText
							: editTitle
						: formik.isSubmitting
						  ? submittingText
						  : submitTitle}
				</LoadingButton>
			</Grid>
		</Grid>
	</form>
);

FormTemplate.defaultProps = {
	submitTitle: 'Submit',
	editTitle: 'Update',
	submittingText: 'Submitting',
	updatingText: 'Updating',
	isEdit: false,
	containerCols: { xs: 12, md: 6, lg: 4 },
	fieldCols: { xs: 12, md: 6, lg: 4 },
};

FormTemplate.propTypes = {
	formik: PropTypes.objectOf(PropTypes.func).isRequired,
	formTitle: PropTypes.string.isRequired,
	fields: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.string)).isRequired,
	submitTitle: PropTypes.string,
	isEdit: PropTypes.string,
	editTitle: PropTypes.string,
	submittingText: PropTypes.string,
	updatingText: PropTypes.string,
	containerClass: PropTypes.string.isRequired,
	titleClass: PropTypes.string.isRequired,
	rowFieldClass: PropTypes.string.isRequired,
	containerCols: PropTypes.objectOf(PropTypes.string),
	fieldCols: PropTypes.objectOf(PropTypes.string),
};

export default FormTemplate;
