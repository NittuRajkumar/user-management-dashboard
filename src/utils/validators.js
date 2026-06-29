export const validateUserForm = ({ firstName, lastName, email, department }) => {
  const errors = {};

  if (!firstName || firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters.';
  }

  if (!lastName || lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!department || !department.trim()) {
    errors.department = 'Department is required.';
  }

  return errors;
};
