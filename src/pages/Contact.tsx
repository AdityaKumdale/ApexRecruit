import { Form } from "react-router-dom";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";

export default function Contact() {
    return (
        <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
                        Get in Touch
                    </h1>
                    <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
                        Have questions about ApexRecruit? We're here to help you find the best tech talent or your next dream job.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
                    {/* Contact Info */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8 sm:p-12 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h2>
                        
                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 bg-orange-100 rounded-lg p-3">
                                    <HiOutlineMail className="h-6 w-6 text-orange-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-medium text-slate-900">Email</h3>
                                    <p className="mt-1 text-slate-500">gs@apexrecruit.com</p>
                                    <p className="mt-1 text-slate-500">support@apexrecruit.com</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start">
                                <div className="flex-shrink-0 bg-orange-100 rounded-lg p-3">
                                    <HiOutlinePhone className="h-6 w-6 text-orange-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-medium text-slate-900">Phone</h3>
                                    <p className="mt-1 text-slate-500">+1 (555) 123-4567</p>
                                    <p className="mt-1 text-sm text-slate-400">Mon-Fri from 8am to 5pm</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 bg-orange-100 rounded-lg p-3">
                                    <HiOutlineLocationMarker className="h-6 w-6 text-orange-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-medium text-slate-900">Office</h3>
                                    <p className="mt-1 text-slate-500">123 Innovation Drive<br/>Tech District, San Francisco<br/>CA 94105, USA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8 sm:p-12 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a message</h2>
                        
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="first-name" className="block text-sm font-medium text-slate-700">First name</label>
                                    <input type="text" name="first-name" id="first-name" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                </div>
                                <div>
                                    <label htmlFor="last-name" className="block text-sm font-medium text-slate-700">Last name</label>
                                    <input type="text" name="last-name" id="last-name" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                                <input type="email" name="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Subject</label>
                                <input type="text" name="subject" id="subject" className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                                <textarea id="message" name="message" rows={4} className="mt-1 block w-full rounded-md border-gray-300 border p-3 shadow-sm focus:border-orange-500 focus:ring-orange-500"></textarea>
                            </div>

                            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
