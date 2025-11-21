import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Register = () => {
  const { createUser, setUser,updateUser } = use(AuthContext);

  const [nameError, setNameError] = useState("");

  const navigate =useNavigate()
  const handleRegister = (event) => {
    event.preventDefault();
    // console.log(event.target);
    const form = event.target;
    const name = form.name.value;
    if (name.length < 5) {
      setNameError("Name should have at least 5 characters");
      return;
    } else {
      setNameError("");
    }
    const photoURL = form.photoURL.value;
    const email = form.email.value;
    const password = form.password.value;

    // console.log(name, email, photoURL, password);

    createUser(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        // console.log(user);
        updateUser({ displayName: name, photoURL: photoURL }).then(() => {
          setUser({ ...user, displayName: name, photoURL: photoURL });
          navigate('/')
        }).catch(error => {
          // console.log(error);
          setUser(user)
        })
        
      })
      .catch((error) => {
        // console.log(error);
        setError(error);
      });
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl mx-auto text-center">
          Register your account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />
            {nameError && <p className="text-xs text-error">{nameError}</p>}
            {/* photo url */}
            <label className="label">Photo URL</label>
            <input
              name="photoURL"
              type="text"
              className="input"
              placeholder="Enter your photo URL"
              required
            />
            {/* email */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />
            {/* password */}
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
              required
            />

            {/* <div>
              <a className="link link-hover">Forgot password?</a>
            </div> */}

            <button type="submit" className="btn btn-neutral mt-4">
              Register Now
            </button>
          </fieldset>
          <p className="font-bold text-center pt-5">
            Already Have An Account ? Please{" "}
            <Link
              to="/auth/login"
              className="bg-gradient-to-r from-[#FF8C47] to-[#F75B5F] bg-clip-text text-transparent"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
