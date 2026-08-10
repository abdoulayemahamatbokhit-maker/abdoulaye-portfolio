type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {

  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "bg-slate-800 hover:bg-slate-700 text-white",

    outline:
      "border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white",
  };

  return (
    <button
      className={`px-6 py-3 rounded-lg font-semibold transition duration-300 ${styles[variant]}`}
    >
      {children}
    </button>
  );
}