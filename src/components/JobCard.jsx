const JobCard = ({ job }) => (
    <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-1 border border-slate-300 flex flex-col justify-between">
        <div>
            <div className="flex justify-between items-start mb-3 gap-4 flex-wrap">
                <h4 className="text-lg font-bold text-slate-900 flex-shrink-1">{job.title}</h4>
                <span
                    className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium max-w-[120px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
                    title={job.source}
                >
                    {job.source}
                </span>
            </div>
            <p className="text-slate-700 font-semibold mb-0">{job.company}</p>
            <p className="text-sm text-slate-500 mb-5">{job.location}</p>

            <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Top Skills</h5>
                <div className="flex flex-wrap gap-2">
                    {job.required_skills && job.required_skills.length > 0 ? (
                        job.required_skills.slice(0, 4).map((skill, i) => (
                            <span key={i} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-1 rounded-full">{skill}</span>
                        ))
                    ) : (
                        <span className="text-xs text-slate-400">Not specified</span>
                    )}
                </div>
            </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
            <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">{job.job_type}</span>
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">{job.date_posted}</span>
            </div>
            <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-md text-white font-bold py-2 px-5 rounded-lg text-sm transition-transform transform hover:scale-105 whitespace-nowrap"
            >
                Apply
            </a>
        </div>
    </div>
);

export default JobCard;
