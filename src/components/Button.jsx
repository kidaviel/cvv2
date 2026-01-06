function Button({ name, handleClick, index, className }) {
  return (
    <button className={className} onClick={handleClick} index={index}>
      {name}
    </button>
  );
}

export default Button;
