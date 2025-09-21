import FilterInput from "./FilterInput";
import { countries, locationData } from "../data/locationData";

const JobFilters = ({ filters, setFilters, locationFilter, setLocationFilter, onSearch, isLoading }) => {
    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        if (name === "country") {
            setLocationFilter({ country: value, state: "" });
        } else {
            setLocationFilter(prev => ({ ...prev, state: value }));
        }
    };

    return (
        <div className="p-6 bg-white/70 backdrop-blur-lg rounded-3xl shadow-lg border border-white/20 mb-8">
            <h3 className="text-xl font-bold mb-4 text-slate-900">Filter Job Postings</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
                <FilterInput name="time_posted" label="Recency" options={['past_hour', 'past_24_hours', 'past_week', 'past_month']} value={filters.time_posted} onChange={handleFilterChange} />
                <FilterInput name="job_type" label="Job Type" options={['Full-time', 'Part-time', 'Contract', 'Internship']} value={filters.job_type} onChange={handleFilterChange} />
                <FilterInput name="experience_level" label="Experience" options={['Entry-Level', 'Mid-Level', 'Senior-Level']} value={filters.experience_level} onChange={handleFilterChange} />
                <FilterInput name="country" label="Country" options={countries} value={locationFilter.country} onChange={handleLocationChange} />
                <FilterInput name="state" label="State / Region" options={locationData[locationFilter.country] || []} value={locationFilter.state} onChange={handleLocationChange} />
                <button onClick={onSearch} disabled={isLoading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-2.5 px-4 rounded-lg transition-transform transform hover:scale-105 disabled:opacity-50">
                    {isLoading ? 'Searching...' : 'Search'}
                </button>
            </div>
        </div>
    );
};

export default JobFilters;
