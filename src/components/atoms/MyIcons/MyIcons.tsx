import { getTwColor } from "@utils/color";
import React, { FC, SVGProps, useMemo } from "react";

//TODO: ADD ANOTHER ICON NAME
type IconName = "user";

interface MyIconsProp extends SVGProps<SVGAElement> {
  name: IconName;
  size?: number;
}

const EnumIcon: Record<IconName, React.FC> = {
  user: require("./Icons/IcUser").default,
};

const MyIcons: FC<MyIconsProp> = ({
  name,
  size,
  fill,
  height,
  width,
  ...props
}) => {
  const IconComponent = EnumIcon[name];
  const extendProps = useMemo(
    () => ({
      height: size || height,
      width: size || width,
      fill: getTwColor(fill as string | undefined),
    }),
    [fill, height, size, width]
  );
  return <IconComponent {...props} {...extendProps} />;
};

export default MyIcons;
