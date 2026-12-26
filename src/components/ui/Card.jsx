
function Card({
  children,
  className = "",
  padding = true,
  ...rest
}) {
  return (
    <div
      {...rest}
      className={`
        bg-gray-800 rounded-xl
        shadow-lg overflow-hidden
        ${padding ? "p-5" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;
