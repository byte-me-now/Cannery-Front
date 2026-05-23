import { TailSpin } from "react-loader-spinner";

interface SpinnerProps {
  visible: boolean;
}

const Spinner = ({ visible }: SpinnerProps) => (
  <TailSpin
    visible={visible}
    height="20"
    width="20"
    color="#FFFFFF"
    ariaLabel="tail-spin-loading"
    radius="1"
    wrapperStyle={{}}
    wrapperClass=""
  />
);

export default Spinner;
