import { useAuth } from "../hooks/authHooks";

function RegisterPage() {
    let { navigate, register, handleSubmit, errors, registerForm } = useAuth();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-center text-gray-800">
                    Create Account
                </h1>

                <p className="text-center text-gray-500 mt-2 mb-8">
                    Register a new account
                </p>

                <form onSubmit={handleSubmit(registerForm)} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Name
                        </label>

                        <input
                            {...register("name", {
                                required: "Name is required",
                            })}
                            type="text"
                            placeholder="Enter your name"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 
                         focus:border-transparent"
                        />
                    </div>
                    {errors.name && (
                        <p className="text-red-700">{errors.name.message}</p>
                    )}

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>

                        <input
                            {...register("email", {
                                required: "email is required",
                            })}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 
                         focus:border-transparent"
                        />
                    </div>
                    {errors.email && (
                        <p className="text-red-700">{errors.email.message}</p>
                    )}

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Password
                        </label>

                        <input
                            {...register("password", {
                                required: "password is required",
                                minLength: {
                                    value: 8,
                                    message:
                                        "Minimum 8 characters is required.",
                                },
                            })}
                            type="password"
                            placeholder="Create a password"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 
                         focus:border-transparent"
                        />
                        {errors.password && (
                            <p className="text-red-700">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg 
                       font-semibold hover:bg-blue-700 transition duration-200"
                    >
                        Register
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?{" "}
                    <button
                        className="text-blue-600 hover:underline"
                        onClick={() => navigate("/")}
                    >
                        Login
                    </button>
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;
