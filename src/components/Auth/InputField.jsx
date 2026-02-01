const InputField = ({ id, label, type, placeholder }) => {
    return (
        <div className="space-y-1">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-gray-700"
            >
                {label}
            </label>

            <input
                id={id}
                type={type}
                placeholder={placeholder}
                className="
                    w-full
                    px-3 py-2
                    border border-gray-300
                    rounded-lg
                    text-sm
                    focus:outline-none
                    focus:ring-2
                    focus:ring-indigo-500
                    focus:border-indigo-500
                "
            />
        </div>
    );
};

export default InputField;
