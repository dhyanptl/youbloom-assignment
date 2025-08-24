# 🌸 YouBloom Assignment

This project is a React application that demonstrates authentication, routing, API fetching, and validation using JSONPlaceholder.

## 📂 Folder / File Structure

- **src/context/AuthContext.jsx**  
  Holds global authentication state and login/logout functions.

- **src/pages/Login.jsx**  
  Login page with phone validation and redirect on success.

- **src/pages/Main.jsx**  
  Main list page that fetches posts, supports search, and shows results.

- **src/pages/Details.jsx**  
  Post details page that displays one post and its comments.

- **src/services/api.js**  
  Contains helper functions for calling JSONPlaceholder API (fetch posts, single post, comments).

- **src/utils/validation.js**  
  Utility function to validate phone numbers (e.g., must start with `+254`).

- **src/test/validation.test.js**  
  Unit test verifying the phone number validation works correctly.

- **src/App.jsx**  
  Root component; defines routes and wraps everything with `AuthContext`.

- **src/App.css**  
  Styles for the App component.

- **src/index.css**  
  Tailwind and global CSS imports.

- **src/main.jsx**  
  Entry point; mounts `App` into the DOM and enables routing.

---

## 🚀 Features
- Authentication
- Phone number validation (`+254` format)
- Post listing with search
- Post details with comments
- API integration with JSONPlaceholder
- Unit testing for validation logic
