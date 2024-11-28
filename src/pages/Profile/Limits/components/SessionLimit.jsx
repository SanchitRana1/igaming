/* eslint-disable no-unused-expressions */
/* eslint-disable no-lone-blocks */
import React, { useEffect } from "react";

import { makeStyles } from '@mui/styles';
import Select from 'react-select';
import {CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import { PropTypes } from "prop-types";
import Button from "components/molecules/Button/index";
import { Typography } from "@mui/material/index";
// import Creatable from "react-select/creatable";
import { colourStyles } from "components/molecules/ReactSelect/style";

import { sessionLimit } from "../schema";

const SessionLimit = ({ userDetails, t, handleSessionLimit }) => {
	const options = [
		{ value: '1', label: "1 Hour" },
		{ value: '3', label: "3 Hours" },
		{ value: '5', label: "5 Hours" },
		{ value: '7', label: "7 Hours" },
		{ value: '12', label: "12 Hours" },
	];

	const { updateSessionLoading } = useSelector((state) => state.sportbook.userProfile)
	const { userInfo } = useSelector(state => state?.sportbook?.userInfo)


	const { validateField, values, setFieldValue, errors } = useFormik({
		initialValues: {
			timePeriod: userInfo?.sessionLimit || "",
			reset: false,
		},
		validationSchema: sessionLimit(t),
	});

	useEffect(() => {
		if (userInfo?.sessionLimit) {
			setFieldValue("timePeriod", userInfo?.sessionLimit);
		}
	}, [userInfo]);

	const handleCustomSubmit = (key, resetString) => {
		validateField(key);
		if (!errors[key]) {
			if (resetString === "reset") {
				setFieldValue("timePeriod", "");
			}
			handleSessionLimit({
				value: resetString === "reset" ? null : values[key],
				key: "sessionLimit",
			});
		}
	};

	const isFieldDisabled =
		new Date(userDetails?.sessionLimitExpiry).getTime() > new Date().getTime();

		const useStyles = makeStyles({
			circularProgress: {
			  color: 'black !important' , // Set color to black
			  marginTop:"6px !important"
			},
		  });
	
		  const classes = useStyles();


	return (
		<div className="mt-2">
			<Typography variant="h6">
				{t("session")} {t("limit")}
			</Typography>
			<div>
				<Typography>{t("sessionInfo")}</Typography>
				<div>
					<small className="d-block mb-1 mt-2">{t("timePeriod")}</small>
					<div className="d-flex justify-content-between session-limit-btn w-100">
						<div className="d-flex gap-4 w-100">
							<Select
								value={options.find(option => option.value === values.timePeriod)}
								isDisabled={isFieldDisabled}
								placeholder="Select an option"
								isClearable
								styles={colourStyles}
								classNamePrefix="react-select-custom-style"
								options={options}
								onChange={(selectedOption) => {
									setFieldValue("reset", false);
									setFieldValue("timePeriod", `${selectedOption?.value}`);
								}}
								className="w-50"
							/>

							<div className="btn-container  text-right d-flex ">
								<Button
									type="submit"
									className="btn btn-primary ms-2 "
									onClick={() => handleCustomSubmit("timePeriod")}
									disabled={
										!values?.timePeriod ||
										values?.timePeriod === (userDetails?.sessionLimit || "")
									}
								>
									{userDetails?.sessionLimit ? (
										<span>
											{t("save")} {t("limit")}
										</span>
									) : 
										 updateSessionLoading ?  <CircularProgress size={22}  className={classes.circularProgress} /> : <span>
											{t("set")} {t("limit")}
										</span>
										
									}
								</Button>
								<Button
									type="button"
									className="btn btn-danger ms-2"
									disabled={
										values?.timePeriod === "" || !userDetails?.sessionLimit
									}
									onClick={() => handleCustomSubmit("timePeriod", "reset")}
								>
									<span>
										{t("remove")} {t("limit")}
									</span>
								</Button>
							</div>
						</div>
					</div>
					<div className="text-warning">{errors.timePeriod}</div>
				</div>
			</div>
		</div>
	);
}
SessionLimit.propTypes = {
	userDetails: PropTypes.shape({
		sessionLimit: PropTypes.string,
		sessionLimitExpiry: PropTypes.string,
	}).isRequired,
	handleSessionLimit: PropTypes.func.isRequired,
	t: PropTypes.func.isRequired,
};
export default SessionLimit;
