/**
 * To check the email validation
 * @function validateEmail
 *
 * @param {string} email
 * @returns {boolean} boolean
 */
export const validateEmail = (email) => {
  const validate = String(email).match(
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  );
  return !!validate;
};

/**
 * Ensure that the password is alphanumeric and includes 4-8 characters.
 *
 * @param {string} password
 * @returns {boolean} boolean
 */
export const validatePassword = (password) => {
  const validate = String(password).match(
    /(?=.*[a-z])(?=.*\d)[A-Za-z0-9!@#$%^&*]{5,}$/
    // /(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/
  );
  return !!validate;
};

/**
 * To check string contain only letters,
 * Vaidates for a-z, A-Z and white space
 *
 * @param {string} string
 * @returns {boolean} boolean
 */
export const validateLetters = (string) => {
  const validate = String(string).match(/^[a-zA-Z ]{1,30}$/);
  return !!validate;
};

/**
 * To check string contain only numbers
 *
 * @param {string} string
 * @returns {boolean} boolean
 */
export const validateNumber = (string) => {
  const validate = String(string).match(/^[0-9]*$/);
  return !!validate;
};

/**
 * To check string contains 3 to 20 characters and may includes letters, numbers, underscores, and dashes
 *
 * @param {string} string
 * @returns {boolean} boolean
 */
export const validateUsername = (string) => {
  const validate = String(string).match(/^(?=.*[a-zA-Z])[a-zA-Z\d]{4,15}$/);
  return !!validate;
};

export const validateBetAmountWithDecimal = (string) => {
  const validate = String(string).match(/^\d*\.?\d{0,9}$/);
  return !!validate;
};

export const validateDecimalUptoNinePlaces = (string) => {
  const validate = String(string).match(/^\d*\.?\d{0,9}$/);
  return !!validate;
};

export const userIs18Plus = (dateString) => {
  const pickedDate = new Date(dateString);
  const currentDate = new Date();

  let age = currentDate.getFullYear() - pickedDate.getFullYear();
  const monthDifference = currentDate.getMonth() - pickedDate.getMonth();

  if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < pickedDate.getDate())) {
    age -= 1;
  }
  return age >= 18;
};

/**
 * Ensure that the field contains only alphanumeric value.
 *
 * @param {string} value
 * @returns {boolean} boolean
 */
export const validateForAlphanumeric = (value) => {
  const validate = String(value).match(/^(?=.*[a-zA-Z])(?=.*\d)[A-Za-z\d]*$/);
  return !!validate;
};
