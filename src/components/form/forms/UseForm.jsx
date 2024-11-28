import { useFormik } from 'formik';

const useForm = ({ initialValues, validationSchema, handleSubmit }) => {
	const formik = useFormik({
		initialValues,
		validationSchema,
		onSubmit: handleSubmit,
		validateOnBlur: true,
		validateOnChange: true,
		validateOnMount: true,
		enableReinitialize: true,
	});
	return { formik };
};

export default useForm;
