const AnalysisSidebar = ({ analysisResult, onStartOver }) => (
    <aside className="lg:col-span-1 p-6 bg-white/70 backdrop-blur-lg rounded-3xl shadow-lg border border-white/20 self-start sticky top-8">
        <h3 className="text-2xl font-bold mb-4 text-slate-900">Resume Analysis</h3>
        <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2 text-slate-700">Top Skills</h4>
            <div className="flex flex-wrap gap-2">
                {analysisResult.skills.map(skill => (
                    <span key={skill} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-1.5 rounded-full">{skill}</span>
                ))}
            </div>
        </div>
        <div>
            <h4 className="font-semibold text-lg mb-2 text-slate-700">Suggested Roles</h4>
            <ul className="space-y-2">
                {analysisResult.roles.map(role => (
                    <li key={role} className="text-slate-800 bg-slate-100 p-2 rounded-md font-medium">{role}</li>
                ))}
            </ul>
        </div>
        <button
            onClick={onStartOver}
            className="w-full mt-8 text-sm text-slate-600 hover:text-indigo-600 transition-colors font-medium"
        >
            &larr; Start Over with a New Resume
        </button>
    </aside>
);

export default AnalysisSidebar;
