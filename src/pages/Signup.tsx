import { Link } from "react-router-dom";

export default function Signup() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#4b4b4b] px-4">
            <div className="bg-white w-full max-w-[400px] p-8 md:p-10 rounded-sm shadow-xl">
                
                <div className="flex flex-col items-center mb-8">
                    <img src="/images/logo.png" alt="ApexRecruit" className="h-20 mb-4 object-contain" />
                    <h1 className="text-2xl font-medium text-gray-900">Create an account</h1>
                    <p className="text-sm text-gray-500 mt-2 text-center">
                        Join ApexRecruit to find your next opportunity
                    </p>
                </div>

                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-1">
                        <label className="sr-only" htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Full Name*"
                            required
                            className="w-full p-3 border border-gray-300 rounded text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="sr-only" htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Email address*"
                            required
                            className="w-full p-3 border border-gray-300 rounded text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="sr-only" htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password*"
                            required
                            className="w-full p-3 border border-gray-300 rounded text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full bg-orange-600 text-white py-3 rounded font-medium mt-2 hover:bg-orange-700 transition-colors"
                    >
                        Sign Up
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-600 hover:underline font-medium">
                        Log in
                    </Link>
                </div>
            </div>
        </div>
    );
}
