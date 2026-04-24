import { HiOutlineSparkles } from "react-icons/hi";

export default function PostJob() {
    return (
        <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <HiOutlineSparkles className="mx-auto h-12 w-12 text-orange-500" />
                    <h1 className="mt-4 text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
                        Post a New Job
                    </h1>
                    <p className="mt-4 text-lg text-slate-500">
                        Find the perfect candidate in minutes with our AI matching.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8 border border-slate-100">
                    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                        
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium leading-6 text-slate-900">Job Details</h3>
                                <p className="mt-1 text-sm text-slate-500">Provide the basic information about the role.</p>
                            </div>

                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                                <div className="sm:col-span-4">
                                    <label htmlFor="job-title" className="block text-sm font-medium text-slate-700">Job Title</label>
                                    <input type="text" name="job-title" id="job-title" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="e.g. Senior React Developer" />
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="job-type" className="block text-sm font-medium text-slate-700">Employment Type</label>
                                    <select id="job-type" name="job-type" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500 bg-white">
                                        <option>Full-time</option>
                                        <option>Part-time</option>
                                        <option>Contract</option>
                                        <option>Freelance</option>
                                    </select>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="location" className="block text-sm font-medium text-slate-700">Location</label>
                                    <input type="text" name="location" id="location" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="e.g. Remote, San Francisco" />
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="salary" className="block text-sm font-medium text-slate-700">Salary Range</label>
                                    <input type="text" name="salary" id="salary" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="e.g. $120k - $150k" />
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="skills" className="block text-sm font-medium text-slate-700">Required Skills (Comma separated)</label>
                                    <input type="text" name="skills" id="skills" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="e.g. React, TypeScript, Node.js" />
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="description" className="block text-sm font-medium text-slate-700">Job Description</label>
                                    <textarea id="description" name="description" rows={6} className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" placeholder="Describe the responsibilities and requirements..."></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="pt-5 border-t border-slate-200">
                            <div className="flex justify-end gap-3">
                                <button type="button" className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">
                                    Cancel
                                </button>
                                <button type="submit" className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors">
                                    Publish Job
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
