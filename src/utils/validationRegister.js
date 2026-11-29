export default function validationRegister({
  name = "",
  phone = "",
  email = "",
  password = "",
  confirmPassword = "",
}) {
  const errors = {
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  if (name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters";
  }

  if (!/^01[0125][0-9]{8}$/.test(phone.trim())) {
    errors.phone = "Invalid phone number";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Invalid email address";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}
