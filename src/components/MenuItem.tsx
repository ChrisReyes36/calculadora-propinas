import type { MenuItemT } from "../types";

type MenuItemProps = {
  item: MenuItemT;
};

const MenuItem = ({ item }: MenuItemProps) => {
  return (
    <button className="border-2 border-teal-400 hover:bg-teal-200 cursor-pointer w-full p-3 flex justify-between">
      <p>{item.name}</p>
      <p className="font-black">${item.price}</p>
    </button>
  );
};

export default MenuItem;
