export default function InputField({
  label,
  placeholder
}) {
  return (
    <div className="input-group">
      <label>{label}</label>

      <input
        placeholder={placeholder}
      />
    </div>
  );
}