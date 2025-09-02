export const inputValidators = {

 isValidName(name) {
    const regex = /^[A-Za-z\s]+$/;
    if (!name) return { status: false, message: "Name is required" };
    if (!regex.test(name)) return { status: false, message: "Name must contain only alphabets" };
    return { status: true, message: "Valid name" };
  },

  isValidUsername(username) {
    const regex = /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>_\-\s]+$/;
    if (!username) return { status: false, message: "Username is required" };
    if (!regex.test(username)) return { status: false, message: "Username can only contain letters, numbers, and special characters" };
    return { status: true, message: "Valid username" };
  },

  isValidPassword(password, username) {
    const regex = /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>_\-\s]+$/;
    if (!password) return { status: false, message: "Password is required" };
    if (!regex.test(password)) return { status: false, message: "Password can only contain letters, numbers, and special characters" };
    if (password === username) return { status: false, message: "Password cannot be the same as username" };
    return { status: true, message: "Valid password" };
  },

  isPasswordConfirmed(password, confirmPassword) {
    if (!confirmPassword) return { status: false, message: "Confirm password is required" };
    if (password !== confirmPassword) return { status: false, message: "Passwords do not match" };
    return { status: true, message: "Passwords match" };
  },

  isValidGoogleEmail(email) {
    const regex = /^[A-Za-z0-9._%+-]+@gmail\.com$/;
    if (!email) return { status: false, message: "Email is required" };
    if (!regex.test(email)) return { status: false, message: "Only Gmail addresses are allowed" };
    return { status: true, message: "Valid email" };
  },

  isValidPhone(phone) {
    const regex = /^\+\d{1,3}\d{7,12}$/;
    if (!phone) return { status: false, message: "Phone number is required" };
    if (!regex.test(phone)) return { status: false, message: "Phone must include country code and valid number (e.g., +919876543210)" };
    return { status: true, message: "Valid phone number" };
  }
};