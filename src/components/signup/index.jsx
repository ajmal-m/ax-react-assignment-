import { useState } from "react";
import InputField from "../reusable/input";
import { inputValidators } from "../../utils/validators";

const SignupForm = () => {

    const [signupData, setSignUpData] = useState({ name: "", username: "", email: "", phonenumber:"", newPassword:"", confirmNewPassword:"" });

    const updateSignupData = (field, value) => {
        setSignUpData({ ...signupData, [field]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Signup Data:", signupData);
    }

    return(
        <>
            <div className="w-[300px] sm:w-[60%] h-auto pb-[26px] bg-white flex flex-col items-center">
                <div className="h-[100px] bg-[#016b5e] flex flex-col justify-center items-center w-full">
                    <h1 className="text-[23px] text-white">Create New Account</h1>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="w-full flex flex-col lg:flex-row justify-center items-center gap-[24px]">
                        <div>
                            <InputField 
                              label={'NAME'} id={'name'} type={'text'} 
                            value={signupData.name} setValue={updateSignupData} validator={inputValidators.isValidName} />
                            <InputField label={'Email'} id={'email'} type={'email'} value={signupData.email} setValue={updateSignupData} validator={inputValidators.isValidGoogleEmail} />
                            <InputField label={'NEW PASSWORD'} id={'newPassword'} type={'password'} value={signupData.newPassword} setValue={updateSignupData} validator={inputValidators.isValidPassword} />

                        </div>
                        <div>
                            <InputField label={'USERNAME'} id={'username'} type={'text'} value={signupData.username} setValue={updateSignupData} validator={inputValidators.isValidUsername} />
                            <InputField label={'PHONE NO'} id={'phonenumber'} type={'text'} value={signupData.phonenumber} setValue={updateSignupData} validator={inputValidators.isValidPhone} />
                            <InputField label={'CONFIRM PASSWORD'} id={'confirmNewPassword'} type={'password'} value={signupData.confirmNewPassword} setValue={updateSignupData} validator={() => inputValidators.isPasswordConfirmed(signupData.confirmNewPassword, signupData.newPassword )} />

                        </div>
                    </div>
                    <div className="flex justify-end mt-[16px]">
                        <button className="
                            bg-[#016b5e] text-white w-[200px] h-[30px] 
                            text-[13px] font-[400] rounded cursor-pointer"
                        >
                            SIGN UP
                        </button>
                    </div>
                </form>
                
            </div>
        </>
    )
};

export default SignupForm;