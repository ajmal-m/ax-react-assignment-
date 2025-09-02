
const AuthLayout = ({ children }) => {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-[#bfdad6] overflow-y-auto p-[24px]">
            {children}
        </div>
    );
}

export default AuthLayout;
