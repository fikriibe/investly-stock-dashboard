import React, { ButtonHTMLAttributes, FC, useMemo } from "react";
import Image, { StaticImageData } from "next/image";
import { MyIcon } from "../MyIcon";

type MyAvatarSize = "xxl" | "xl" | "lg" | "md" | "sm" | "xs";

interface MyAvatarProp
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  type?: "icon" | "photo" | "theme";
  size?: MyAvatarSize;
  source?: StaticImageData["src"];
}

const EnumSize: Record<MyAvatarSize, string> = {
  xxl: "h-16",
  xl: "h-[52px]",
  lg: "h-10",
  md: "h-8",
  sm: "h-6",
  xs: "h-4",
};

const EnumIconSize: Record<MyAvatarSize, number> = {
  xxl: 32,
  xl: 28,
  lg: 24,
  md: 20,
  sm: 16,
  xs: 12,
};

const MyAvatar: FC<MyAvatarProp> = ({ type, size, source, ...props }) => {
  const renderSize = EnumSize[size ?? "lg"];
  const renderContent = useMemo(() => {
    if (type === "theme") {
      return (
        <Image src={"/avatar-theme.webp"} alt="my-avatar-theme" fill={true} />
      );
    }
    if (type === "photo" && source) {
      return <Image src={source} alt="my-avatar-photo" fill={true} className={props.className} />;
    }
    return (
      <MyIcon
        size={EnumIconSize[size ?? "lg"]}
        fill="neutral-100"
        name="user"
      />
    );
  }, [props.className, size, source, type]);
  return (
    <button
      {...props}
      className={`relative group rounded-full group-active:bg-primary-700 items-center justify-center flex aspect-square overflow-hidden bg-primary-600 ${renderSize}`}
    >
      {renderContent}
      <div
        className={`rounded-full opacity-0 group-active:opacity-50 absolute aspect-square bg-neutral-700 top-0 left-0 ${renderSize}`}
      />
    </button>
  );
};

export default MyAvatar;
