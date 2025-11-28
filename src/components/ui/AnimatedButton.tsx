interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedButton({ children, className = "", ...props }: AnimatedButtonProps) {
  return (
    <button
      {...props}
      className={`
        relative overflow-hidden rounded-full px-5 py-2 font-semibold
        bg-primary text-shell shadow-md transition
        hover:scale-[1.03] active:scale-[0.97]
        hover:bg-primary-light
        before:absolute before:inset-0 before:bg-white/10
        before:opacity-0 hover:before:opacity-100
        before:transition-opacity
        ${className}
      `}
    >
      {children}
    </button>
  );
}