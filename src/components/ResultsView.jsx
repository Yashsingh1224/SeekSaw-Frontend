import { useEffect, useState } from "react";
import AnalysisSidebar from "./AnalysisSidebar";
import JobFilters from "./JobFilters";
import JobList from "./JobList";

const ResultsView = ({ analysisResult, jobs, isLoadingJobs, onSearchJobs, onStartOver }) => {
    const [filters, setFilters] = useState({
        time_posted: 'past_week',
        job_type: '',
        experience_level: '',
    });
    const [locationFilter, setLocationFilter] = useState({
        country: "India",
        state: ""
    });

    useEffect(() => {
        onSearchJobs(filters, locationFilter);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [analysisResult]);

    const handleSearchClick = () => {
        onSearchJobs(filters, locationFilter);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <AnalysisSidebar analysisResult={analysisResult} onStartOver={onStartOver} />
            <section className="lg:col-span-3">
                <JobFilters
                    filters={filters}
                    setFilters={setFilters}
                    locationFilter={locationFilter}
                    setLocationFilter={setLocationFilter}
                    onSearch={handleSearchClick}
                    isLoading={isLoadingJobs}
                />
                <JobList jobs={jobs} isLoading={isLoadingJobs} />
            </section>
        </div>
    );
};

export default ResultsView;
