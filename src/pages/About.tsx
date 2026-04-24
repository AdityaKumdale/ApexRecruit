export default function About() {
    return (
        <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
                        About <span className="text-orange-600">ApexRecruit</span>
                    </h1>
                    <p className="text-xl text-slate-500">
                        Bridging the gap between extraordinary tech talent and innovative companies.
                    </p>
                </div>

                <div className="prose prose-lg prose-orange mx-auto text-slate-600">
                    <p className="lead text-2xl font-medium text-slate-800 mb-8 text-center leading-relaxed">
                        We believe that the traditional hiring process is broken. Resume screening takes too long, 
                        perfect candidates fall through the cracks, and companies miss out on transformative talent.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-16">
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                            <p>
                                To empower recruiters with AI-driven matching technology that instantly 
                                surfaces top candidates, while giving job seekers a transparent and 
                                rapid path to their next great opportunity.
                            </p>
                        </div>
                        <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100">
                            <h3 className="text-2xl font-bold text-slate-900 mb-4 text-orange-900">Our Vision</h3>
                            <p className="text-orange-800">
                                A world where every professional finds a role that maximizes their potential, 
                                and every company can effortlessly build world-class engineering teams.
                            </p>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Why we're different</h2>
                    <ul className="space-y-6 list-none pl-0">
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold">1</span>
                            <div>
                                <strong className="block text-slate-900 mb-1">AI-Powered Precision Matching</strong>
                                <span>We don't just rely on keyword matching. Our AI understands context, experience depth, and technological ecosystems to generate an 80%+ match accuracy.</span>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold">2</span>
                            <div>
                                <strong className="block text-slate-900 mb-1">Built for Speed</strong>
                                <span>Time-to-hire is a critical metric. By automating the screening phase, we help companies go from posting a job to interviewing candidates in less than 48 hours.</span>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold">3</span>
                            <div>
                                <strong className="block text-slate-900 mb-1">Developer-First Approach</strong>
                                <span>We understand the nuances of tech stacks. Whether it's React, Rust, Go, or Python, we know the difference between a framework user and a language expert.</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
