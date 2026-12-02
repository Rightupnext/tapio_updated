export default function InputField({
  as = "input",
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  rows = 4,
}) {
  const baseClasses = `
    w-full px-4 py-3 border rounded-lg transition-all duration-200 outline-none
  `;

  const errorClasses =
    "border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200";

  const normalClasses =
    "border-gray-200 bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-100 hover:border-gray-300";

  const classes = `${baseClasses} ${
    error && touched ? errorClasses : normalClasses
  }`;

  return (
    <div>
      {as === "textarea" ? (
        <textarea
          rows={rows}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`${classes} resize-none`}
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={classes}
        />
      )}

      {error && touched && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
