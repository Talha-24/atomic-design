import Button from "../atoms/button";

type item = {
  label: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  className: string;
};

interface ButtonGroup extends React.HtmlHTMLAttributes<HTMLDivElement> {
  data: item[];
}

const ButtonGroups: React.FC<ButtonGroup> = ({ data, className }) => {
  return (
    <div className={"flex gap-2.5 items-center " + className}>
      {data.map((item, idx) => {
        return (
          <Button
            key={idx}
            label={item.label}
            onClick={item.onClick}
            className={item.className}
          />
        );
      })}
    </div>
  );
};

export default ButtonGroups;
