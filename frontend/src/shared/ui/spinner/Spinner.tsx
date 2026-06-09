import { TailSpin } from "react-loader-spinner";

interface SpinnerProps {
  visible: boolean;
  size?: number;
}

const Spinner = ({ visible, size = 40 }: SpinnerProps) => (
  <div className="flex justify-center items-center py-20">
    <TailSpin
      visible={visible}
      height={size}
      width={size}
      color="#FFFFFF"
      ariaLabel="tail-spin-loading"
      radius="1"
    />
  </div>
);

export default Spinner;
