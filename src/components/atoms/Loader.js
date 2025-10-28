
import { Oval } from "react-loader-spinner";

const Loader = ({ size = 40, color = "#4dd210a3" }) => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <Oval
        height={size}
        width={size}
        color={color}
        visible
        secondaryColor="#e0e0e0"
        strokeWidth={4}
      />
    </div>
  );
};

export default Loader;
