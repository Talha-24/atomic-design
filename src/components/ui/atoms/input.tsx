interface AtomicInput extends React.InputHTMLAttributes<HTMLInputElement> {
  type: string;
  placeholder: string;
}

const Input: React.FC<AtomicInput> = ({ type, placeholder, className, id }) => {

  return <input type={type} placeholder={placeholder} className={className} id={id}/>;
};

export default Input;
