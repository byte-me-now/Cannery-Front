import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { FLAG_ITEMS } from "src/widgets/header/model/constants.tsx";
import { UkraineFlag } from "src/shared/assets/icons/flags";

const DropdownFlags = () => {
  return (
    <Dropdown>
      <DropdownTrigger>
        <button>
          <UkraineFlag className={"w-[30px] h-[30px]"} />
        </button>
      </DropdownTrigger>
      <DropdownMenu>
        {FLAG_ITEMS.map(({ key, flag, label }) => (
          <DropdownItem key={key} startContent={flag}>
            {label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default DropdownFlags;
