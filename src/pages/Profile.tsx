import { FaUserCircle } from "react-icons/fa";

export default function Profile() {
    const user = JSON.parse(localStorage.getItem('user') || '{"name": "User", "email": "user@test.com"}');

    return (
        <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl mb-8">
                    My Profile
                </h1>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-8">
                        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                            <FaUserCircle className="h-24 w-24 text-gray-300" />
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                                <p className="text-gray-500">{user.email}</p>
                                <button className="mt-3 text-sm font-medium text-orange-600 hover:text-orange-700 bg-orange-50 px-3 py-1 rounded-md transition-colors">
                                    Change Avatar
                                </button>
                            </div>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                                    <input type="text" name="name" id="name" defaultValue={user.name} className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                                    <input type="email" name="email" id="email" defaultValue={user.email} className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" disabled />
                                    <p className="mt-1 text-xs text-gray-500">Email cannot be changed directly.</p>
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="bio" className="block text-sm font-medium text-slate-700">Professional Bio</label>
                                <textarea id="bio" name="bio" rows={4} className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="Tell companies a little about yourself..."></textarea>
                            </div>

                            <div>
                                <label htmlFor="resume" className="block text-sm font-medium text-slate-700">Resume Link (URL)</label>
                                <input type="url" name="resume" id="resume" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="https://..." />
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button type="submit" className="bg-slate-900 text-white font-medium py-2 px-6 rounded-md hover:bg-slate-800 transition-colors">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
