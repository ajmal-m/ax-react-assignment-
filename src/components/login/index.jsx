import { useState } from "react";
import InputField from "../reusable/input";
import { Link } from "react-router-dom";
import { inputValidators } from "../../utils/validators";

const LoginForm = () => {

    const [loginData, setLoginData] = useState({ username: "", password: "" });

    const updateLoginData = (field, value) => {
        setLoginData({ ...loginData, [field]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", loginData);
    }

    return(
        <>
            <div className="w-[300px] sm:w-[60%] h-[400px] bg-white flex flex-col items-center">
                <div className="h-[100px] bg-[#016b5e] flex flex-col justify-center items-center w-full">
                    <h1 className="text-[33px] text-white">Login</h1>
                    <p className="text-[13px] text-white font-[400]">Sign in to continue</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <InputField label={'USERNAME'} id={'username'} type={'text'} value={loginData.username} setValue={updateLoginData} validator={inputValidators.isValidName} />

                    <InputField label={'NEW PASSWORD'} id={'password'} type={'password'} value={loginData.password} setValue={updateLoginData} validator={inputValidators.isValidPassword} />

                    <div className="flex justify-center w-full mt-[16px]">
                        <button 
                           type="submit"
                            className="
                                bg-[#016b5e] text-white w-[100px] h-[30px] 
                                text-[13px] font-[400] rounded cursor-pointer
                            "
                        >
                            Login
                        </button>
                    </div>
                    <div>
                        <p className="text-center text-black text-[13px] mt-4">
                            Don't have an account? <Link to="/signup" className="text-black underline">Sign up</Link>
                        </p>
                    </div>
                </form>
            </div>
        </>
    )
};

export default LoginForm;