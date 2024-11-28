export const colourStyles = {
	control: (styles) => ({
		...styles,
		backgroundColor: "#121C27",
		borderColor: "#878787",
	}),
	option: (styles) => ({
		...styles,
		backgroundColor: "#121C27",
		color: "white",
		borderColor: "#121C27",
	}),
	singleValue: (styles) => ({ ...styles, color: "white" }),
	multiValue: (styles) => ({
		...styles,
		backgroundColor: "#0096b0",
	}),
};
