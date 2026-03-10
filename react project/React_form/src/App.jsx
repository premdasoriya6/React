import { useState } from "react";
import "./App.css";

function App() {
  const [FormData, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...FormData,
      [name]: value,
    });
  };

  const validate = () => {
    let newError = {};

    if (!FormData.name.trim()) {
      newError.name = "Name is Required";
    }

    if (!FormData.email.includes("@gmail.com") && FormData.email.includes(" ") || !FormData.email.trim()) {
      newError.email = "Email is Invalid";
    }

    if (FormData.password.length < 6) {
      newError.password = "Password Should be greater than 6 Characters";
    }

    if (FormData.confirmPassword != FormData.password) {
      newError.confirmPassword = "Password does not match..";
    }

    setError(newError);

     return Object.keys(newError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("Form Submitted", FormData);
      alert("Registration Successful");
    }
  };

  //  ********************* logic part ******************************
  return (
    <div>
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Enter your Name"
          onChange={handleChange}
        />
        <p>{error.name}</p>

        <input
          name="email"
          placeholder="Enter your Email"
          onChange={handleChange}
        />
        <p>{error.email}</p>

        <input
          type="password"
          name="password"
          placeholder="Enter your Password"
          onChange={handleChange}
        />
        <p>{error.password}</p>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Enter your Password again"
          onChange={handleChange}
        />
        <p>{error.confirmPassword}</p>

        <button type="submit" onClick={handleSubmit}>Register</button>
      </form>
    </div>
  );
}

export default App;
