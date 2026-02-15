import { Link } from 'react-router';

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navigation */}
            <nav className="flex items-center justify-between px-10 py-6 bg-white border-b border-slate-100">
                <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">MERNX</h1>
                <div className="space-x-8 text-slate-600 font-medium">
                    <Link to="/login" className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Login</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-6 pt-20 pb-16 text-center">
                <h2 className="text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                    The Ultimate Starter for <br />
                    <span className="text-indigo-600">Modern MERN Apps</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Pre-configured with TypeScript, Redux Toolkit, RTK Query, and Express v5.
                    Build scalable applications in minutes, not hours.
                </p>

                <div className="flex justify-center gap-4 mb-20">
                    <Link to="https://github.com/nasim0994?tab=repositories" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 transition-all shadow-xl">Get Started Free</Link>
                    <a href="https://github.com/nasim0994" target="_blank" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 transition-all">GitHub Stars ⭐</a>
                </div>

                {/* Tech Stack Icons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Database</span>
                        <p className="text-slate-900 font-semibold italic text-lg">MongoDB</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Server</span>
                        <p className="text-slate-900 font-semibold italic text-lg">Express v5</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-sm font-bold uppercase tracking-widest text-slate-400">State</span>
                        <p className="text-slate-900 font-semibold italic text-lg">Redux Toolkit</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Styles</span>
                        <p className="text-slate-900 font-semibold italic text-lg">Tailwind CSS</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;