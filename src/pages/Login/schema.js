import * as Yup from 'yup'

export const userLoginSchema = (t) => Yup.object().shape({
  email: Yup.string().required(t('emailUserNameRequired')),
  password: Yup.string().required(t('passwordRequired'))
})
