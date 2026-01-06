function Input({
  label,
  type,
  value,
  handleChange,
  id,
  name,
  index,
  className,
}) {
  return (
    <>
      <label htmlFor={id} className={className}>
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={handleChange}
        key={index}
        className={className}
      ></input>
    </>
  );
}

export default Input;
