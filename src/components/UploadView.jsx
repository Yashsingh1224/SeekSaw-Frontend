import UploadIcon from "./UploadIcon";

const UploadView = ({ onFileChange, onAnalyze, fileName, isLoading, resumeFile }) => (
    <div className="max-w-xl mx-auto p-8 bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20">
        <div className="flex flex-col items-center justify-center w-full">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-slate-300 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-blue-50 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadIcon />
                    <p className="mb-2 text-lg text-slate-500"><span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop</p>
                    <p className="text-sm text-slate-500">PDF only (MAX. 5MB)</p>
                    {fileName && <p className="mt-4 text-md text-green-600 font-medium">{fileName}</p>}
                </div>
                <input id="dropzone-file" type="file" className="hidden" accept=".pdf" onChange={onFileChange} />
            </label>
        </div>
        <button
            onClick={onAnalyze}
            disabled={isLoading || !resumeFile}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
        >
            {isLoading ? 'Analyzing...' : 'Analyze My Resume'}
        </button>
    </div>
);

export default UploadView;
