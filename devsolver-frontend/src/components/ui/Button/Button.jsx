import "./Button.css";

const Button = ({
  text,
  onClick,
  type = "button",
  variant,
  disabled = false,
}) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;