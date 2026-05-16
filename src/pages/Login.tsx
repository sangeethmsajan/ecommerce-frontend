// include router here 
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    // const [token, setToken] = useState("");
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setErrors({
            ...errors,
            [e.target.name]: ""
        });
    };
    const validateForm = () => {
        let newErrors: Record<string, string> = {};
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        }
        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        }
        return newErrors;
    };
    const handleSubmit = async (e) => {
        try {

            e.preventDefault();
            setLoading(true);
            const validationErrors = validateForm();
            setErrors(validationErrors);
            if (Object.keys(validationErrors).length === 0) {
                console.log("Form is valid");
                const response = await axios.post(
                    'http://localhost:3000/api/auth/login',
                    {
                        email: formData.email,
                        password: formData.password
                    }
                );
                const token = response.data.accessToken;
                localStorage.setItem('token', token);
                const verifyResponse = await axios.post(
                    'http://localhost:3000/api/auth/verify',
                    {
                        // name: 'Sangeeth',
                        // email: 'sangeeth@example.com',
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                console.log(verifyResponse)
                setSuccessMessage("Login successful!");
                navigate("/dashboard")
            }
        }
        catch (error) {
            console.log(error);
            setLoading(false);

        }
        finally {
            setLoading(false);
        }

    };



    return (
        <div className="relative min-h-screen bg-[#0f172a] text-white flex">

            {/* Top Right Sign Up Link */}
            {/* <Link
                to="/register"
                className="absolute top-4 right-4 hidden md:block text-white md:top-8 md:right-8"
            >
                Sign Up
            </Link> */}

            {/* Left Section */}
            <div className="hidden lg:flex w-1/2 items-center justify-center border-r border-white/10">
                <div className="max-w-md space-y-6">
                    <h1 className="text-5xl font-bold leading-tight">
                        Ecommerce Admin
                    </h1>

                    <p className="text-slate-400 text-lg">
                        Manage products, orders, customers and analytics from one powerful dashboard.
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <div className='flex w-full lg:w-1/2 items-center justify-center p-4 lg:p-8'>
        <div className='flex w-full max-w-md flex-col items-center justify-center space-y-6'>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full rounded-md bg-blue-800 px-4 py-2 text-white hover:bg-blue-900 focus:outline-none disabled:opacity-50"
            >
            {
              loading
                ? 'Loading...'
                : 'Login'
            }</button>
            {successMessage && <p className="text-green-600 mt-4 text-center text-sm">{successMessage}</p>}
          </form>
        </div>
      </div>
        </div>
    )
}
export default Login