import { Link } from "react-router-dom";
import { HiOutlineExclamationCircle } from "react-icons/hi";

export default function NotFound() {
    return (
        <div className="bg-slate-50 min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-md w-full p-8 bg-white rounded-2xl shadow-xl border border-slate-100">
                <HiOutlineExclamationCircle className="mx-auto h-20 w-20 text-orange-500 mb-6" />
                <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-2">404</h1>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Page not found</h2>
                <p className="text-slate-500 mb-8">
                    Sorry, we couldn't find the page you're looking for. It might have been removed, renamed, or doesn't exist.
                </p>
                <Link 
                    to="/" 
                    className="inline-flex justify-center w-full py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
                >
                    Return to Home
                </Link>
            </div>
        </div>
    );
}