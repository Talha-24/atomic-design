interface AtomicButton extends Omit< React.ButtonHTMLAttributes<HTMLButtonElement>, "children" >{
  label: string;
}

const Button: React.FC<AtomicButton> = ({ label, onClick, className }) => {
  return (
    <button onClick={onClick} className={className}>
      {label}
    </button>
  );
};

export default Button;
