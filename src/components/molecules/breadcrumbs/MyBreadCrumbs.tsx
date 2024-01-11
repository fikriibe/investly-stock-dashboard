import React, { FC, useMemo } from "react";
import { Breadcrumb, CustomFlowbiteTheme } from "flowbite-react";

type BreadCrumbItem = {
  title: string;
  path?: string;
};

type MyBreadCrumbsProps = {
  breadcrumbs: BreadCrumbItem[];
  className?: string;
};

const dashboardCrumbs = [
  {
    title: "Dashboard",
    path: "/",
  },
];

const customTheme: CustomFlowbiteTheme = {
  breadcrumb: {
    root: {
      base: "",
      list: "flex items-center",
    },
    item: {
      base: "group flex items-center",
      chevron: "mx-1 h-4 w-4 text-gray-400 group-first:hidden md:mx-2",
      href: {
        off: "flex items-center text-sm font-medium font-inter text-gray-500 dark:text-gray-400",
        on: "flex items-center text-sm font-medium font-inter text-neutral-100 hover:text-success-500 dark:text-neutral-100 dark:hover:text-primary-300",
      },
      icon: "mr-2 h-4 w-4",
    },
  },
};

const MyBreadCrumbs: FC<MyBreadCrumbsProps> = ({ breadcrumbs, className }) => {
  const crumbs = useMemo(() => {
    if (!!breadcrumbs.length) {
      return [...dashboardCrumbs, ...breadcrumbs];
    }
    return dashboardCrumbs;
  }, [breadcrumbs]);

  return (
    <div data-testid="my-breadcrumbs" className={`${className}`}>
      <Breadcrumb theme={customTheme.breadcrumb?.root}>
        {crumbs.map(({ path, title }) => (
          <Breadcrumb.Item
            theme={customTheme.breadcrumb?.item}
            href={path}
            key={path}
          >
            {title}
          </Breadcrumb.Item>
        ))}
      </Breadcrumb>
    </div>
  );
};

export default MyBreadCrumbs;
