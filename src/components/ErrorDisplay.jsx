const ErrorDisplay = ({ error, setError }) => {
    if (!error) return null;

    return (
        <div className="fixed bottom-5 right-5 bg-red-600 text-white p-4 rounded-lg shadow-lg flex items-center z-50">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="ml-4 text-xl font-bold leading-none">&times;</button>
        </div>
    );
};

export default ErrorDisplay;
