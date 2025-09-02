import { Eye, EyeOff } from "lucide-react"; 
import { useEffect, useState } from "react";

const InputField = (
    { label , id, type, setValue, value , validator }
) => {

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState({ status: false, message: "" });

    useEffect(() => {
        if (validator) {
            const { status, message } = validator(value);
            setError({ status, message });
        }
    }, [value, validator]);

    return(
        <>
        <div className="relative w-64 mt-6">
            <input
                type={ type ==='password' ? (showPassword ? 'text' : 'password') : type}
                id={id}
                placeholder=" "
                required
                className="peer w-full border-b-2 border-gray-300 bg-transparent px-0 pt-[26px] pb-1 text-gray-900 
                        focus:border-[#016b5e] focus:outline-none text-[12px]"
                onChange={(e) => setValue(id, e.target.value)}
                value={value}
            />
            <label
                htmlFor={id}
                className={`absolute left-0 top-3 text-gray-500 transition-all 
                        peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                        text-[12px]
                        peer-focus:top-0 peer-focus:text-[#016b5e] font-[500]
                        ${ value && 'top-0 text-[12px] text-[#016b5e]'}`}
            >
                {label}
            </label>
           {
            type === "password" && (
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-0 top-5 text-gray-500 hover:text-gray-700"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            )
           }
           <div className="h-[20px]">
            { !error.status && <p className="text-[red] text-[10px]">{error.message}</p>}
           </div>
        </div>
        </>
    )
};

export default InputField;