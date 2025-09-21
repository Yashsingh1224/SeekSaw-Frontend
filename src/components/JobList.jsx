import JobCard from "./JobCard";
import LoadingSpinner from "./LoadingSpinner";

const JobList = ({ jobs, isLoading }) => {
    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (jobs.length === 0) {
        return (
            <div className="text-center py-16 text-slate-500">
                <p className="text-xl">No jobs found matching your criteria.</p>
                <p>Try adjusting the filters and searching again.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
                <JobCard key={index} job={job} />
            ))}
        </div>
    );
};

export default JobList;
