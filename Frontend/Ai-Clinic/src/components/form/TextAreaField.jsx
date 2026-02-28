const TextAreaField = ({ label, value, onChange, placeholder, name, rows = 4 }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-sm resize-none"
      />
    </div>
  );
};

export default TextAreaField;