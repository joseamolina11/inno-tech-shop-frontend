import { Link } from "react-router";

interface Props {
  subtitle?: string;
}

const CustomLogo = ({ subtitle = "Tech" }: Props) => {
  return (
    <Link to="/" className="flex items-center whitespace-nowrap">
      <span className="font-montserrat font-bold text-xl whitespace-nowrap">
        Inno|
      </span>
      <p className="text-muted-foreground m-0 px-2 whitespace-nowrap">
        {subtitle}
      </p>
    </Link>
  );
};

export default CustomLogo;
