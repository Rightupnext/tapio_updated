import { motion } from "framer-motion";

const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  ...props
}) => {
  const variants = {
    primary: "bg-green-600 text-white hover:bg-green-700",
    outline: "border border-gray-300 text-gray-700 hover:border-green-600",
  };

  const handleClick = (e) => {
    e.stopPropagation(); // 🔥 VERY IMPORTANT
    onClick?.(e);
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`px-4 py-2 rounded font-medium transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
