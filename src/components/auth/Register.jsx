import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AiOutlineLogin } from "react-icons/ai";
import InputField from "../shared/InputField";
import { useDispatch } from "react-redux";
import { authenticateSignInUser, registerNewUser } from "../../store/actions";
import toast from "react-hot-toast";
import { FaUserPlus } from "react-icons/fa";
import Spinners from "../shared/Spinners";

const Register = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const registerHandler = async (data) => {
    console.log("Register clicked", data);
    dispatch(registerNewUser(data, toast, reset, navigate, setLoader));
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center items-center">
      <form
        onSubmit={handleSubmit(registerHandler)}
        className="sm:w-[450px] w-[360px] shadow-custom py-8 sm:px-8 px-4 rounded-md"
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <FaUserPlus className="text-slate-800 text-5xl" />

          <h1 className="text-slate-800 text-center font-montserrat lg:text-2xl font-bold">
            Register Here
          </h1>
        </div>

        <hr className="mt-2 mb-5 text-black" />

        <div className="space-y-4">
          <InputField
            label="Username"
            id="username"
            type="text"
            register={register}
            required
            message="Username is required"
            className={null}
            min={3}
            errors={errors}
            placeholder="Enter your username"
          />
          <InputField
            label="Email"
            id="email"
            type="email"
            register={register}
            required
            message="Email is required"
            className={null}
            min={7}
            errors={errors}
            placeholder="Enter your email"
          />
          <InputField
            label="Password"
            id="password"
            type="password"
            register={register}
            required
            message="Password is required"
            className={null}
            min={6}
            errors={errors}
            placeholder="Enter your password"
          />
          <button
            type="submit"
            disabled={loader}
            className="w-full bg-button-gradient flex gap-2 items-center justify-center font-semibold text-white w-full  py-2 hover:text-slate-400 transition-colors duration-400 rounded-sm my-3"
          >
            {loader ? (
              <>
                <Spinners />
                Loading...
              </>
            ) : (
              <>Login</>
            )}
          </button>
          <p className="text-center text-sm text-slate-700 mt-6">
            Already have an account?
            <Link
              to="/login"
              className="font-semibold underline hover:text-black"
            >
              <span className="text-btnColor">LogIn</span>
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
