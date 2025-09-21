import { Listbox } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

const FilterInput = ({ name, label, options, value, onChange }) => {

    // Wrap onChange to simulate event interface like native select
    const handleChange = (selectedValue) => {
        // Call onChange with event-like object { target: { name, value }}
        onChange({ target: { name, value: selectedValue } });
    };

    return (
        <div className="w-full">
            <label className="block mb-2 text-sm font-medium text-slate-600">{label}</label>
            <Listbox value={value} onChange={handleChange}>
                <div className="relative">
                    <Listbox.Button className="
            w-full cursor-pointer rounded-lg bg-white border border-slate-300 py-2.5 pl-3 pr-10 text-left text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500
            focus:border-indigo-500 transition duration-200 ease-in-out hover:border-indigo-400">
                        {value || "All"}
                        <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-indigo-600">
                            <ChevronDownIcon className="w-5 h-5" aria-hidden="true" />
                        </span>
                    </Listbox.Button>

                    <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <Listbox.Option key="all" value="">
                            {({ selected, active }) => (
                                <div className={
                                    `cursor-pointer select-none py-2 px-4 ${active ? "bg-indigo-100 text-indigo-900" : "text-slate-900"}`
                                }>All</div>
                            )}
                        </Listbox.Option>
                        {options.map(opt => (
                            <Listbox.Option key={opt} value={opt}>
                                {({ selected, active }) => (
                                    <div className={
                                        `cursor-pointer select-none py-2 px-4 ${active ? "bg-indigo-100 text-indigo-900" : "text-slate-900"}`
                                    }>
                                        {opt}
                                    </div>
                                )}
                            </Listbox.Option>
                        ))}
                    </Listbox.Options>
                </div>
            </Listbox>
        </div>
    );
};

export default FilterInput;
