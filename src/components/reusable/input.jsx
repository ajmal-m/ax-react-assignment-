const InputField = (
    { label , id, type, setValue }
) => {
    return(
        <>
        <div className="relative w-64 mt-6">
            <input
                type={type}
                id={id}
                placeholder=" "
                required
                className="peer w-full border-b-2 border-gray-300 bg-transparent px-0 pt-5 pb-1 text-base text-gray-900 
                        focus:border-[#016b5e] focus:outline-none"
                onChange={(e) => setValue(id, e.target.value)}
            />
            <label
                htmlFor={id}
                className="absolute left-0 top-3 text-gray-500 text-base transition-all 
                        peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
                        peer-placeholder-shown:text-base
                        peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#016b5e]"
            >
                {label}
            </label>
        </div>
        </>
    )
};

export default InputField;