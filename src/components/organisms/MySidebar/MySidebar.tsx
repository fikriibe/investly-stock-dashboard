import { MyIcon } from "@components/atoms";
import { IconName } from "@components/atoms/MyIcon/MyIcon";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useRef } from "react";

type Menu = { icon: IconName; link: string };

const MySidebar = () => {
  const router = useRouter();
  const menu = useRef<Menu[]>([
    { icon: "house", link: "/dashboard" },
    { icon: "compas", link: "/compas" },
    { icon: "chart-pie", link: "/chart" },
    { icon: "file", link: "/backoffice" },
  ]).current;

  const renderMenu = useCallback(
    (item: Menu) => {
      const active = router.pathname.includes(item.link);
      return (
        <li
          className={`p-[10px] rounded-md ${active ? "bg-neutral-600" : ""}`}
          key={item.link}
        >
          <Link href={item.link}>
            <MyIcon
              name={item.icon}
              width={20}
              height={20}
              fill={active ? "primary-300" : "white"}
            />
          </Link>
        </li>
      );
    },
    [router.pathname]
  );

  return (
    <div className="bg-neutral-700 px-4 py-3 sidebar">
      <div className="p-2 mb-6 h-10 w-10">
        <Link href="/">
          <Image
            alt="investly-logo"
            src="/logo-square.svg"
            width={24}
            height={24}
          />
        </Link>
      </div>

      <ul className="flex flex-col gap-2">{menu.map(renderMenu)}</ul>
    </div>
  );
};

export default MySidebar;
