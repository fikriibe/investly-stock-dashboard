import { getTwColor } from "@utils/color";
import React, { FC, SVGProps, useMemo } from "react";

//TODO: ADD ANOTHER ICON NAME
export type IconName =
  | "android"
  | "apple"
  | "arrow-down"
  | "arrow-down-line"
  | "arrow-left"
  | "arrow-right"
  | "arrow-up"
  | "arrow-up-down"
  | "arrow-up-line"
  | "arrow-circle-down"
  | "arrow-circle-left"
  | "arrow-circle-right"
  | "arrow-circle-up"
  | "ascending"
  | "atom"
  | "bars"
  | "bell"
  | "bell-slash"
  | "block"
  | "bolt"
  | "bullhorn"
  | "calendar"
  | "camera"
  | "chart"
  | "chart-pie"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "check"
  | "check-circle"
  | "compas"
  | "compas-on-app"
  | "clock"
  | "clock-outline"
  | "comment"
  | "copy"
  | "descending"
  | "diamond"
  | "plus-circle"
  | "image"
  | "investly"
  | "search"
  | "times-circle"
  | "times"
  | "user"
  | "instagram"
  | "linkedin"
  | "redo"
  | "wind"
  | "eye"
  | "eye-slash"
  | "wind"
  | "redo"
  | "star"
  | "info-circle"
  | "download"
  | "undo"
  | "plus"
  | "light-bulb"
  | "google"
  | "lock"
  | "house"
  | "file"
  | "unlock"
  | "trash";

interface MyIconProp extends SVGProps<SVGElement> {
  name: IconName;
  size?: number;
  className?: string;
}

const EnumIcon: Record<IconName, React.FC> = {
  android: require("./Icons/IcAndroid").default,
  apple: require("./Icons/IcApple").default,
  "arrow-down": require("./Icons/IcArrowDown").default,
  "arrow-down-line": require("./Icons/IcArrowDownLine").default,
  "arrow-left": require("./Icons/IcArrowLeft").default,
  "arrow-right": require("./Icons/IcArrowRight").default,
  "arrow-up": require("./Icons/IcArrowUp").default,
  "arrow-up-down": require("./Icons/IcArrowUpDown").default,
  "arrow-up-line": require("./Icons/IcArrowUpLine").default,
  "arrow-circle-down": require("./Icons/IcArrowCircleDown").default,
  "arrow-circle-left": require("./Icons/IcArrowCircleLeft").default,
  "arrow-circle-right": require("./Icons/IcArrowCircleRight").default,
  "arrow-circle-up": require("./Icons/IcArrowCircleUp").default,
  ascending: require("./Icons/IcAscending").default,
  atom: require("./Icons/IcAtom").default,
  bars: require("./Icons/IcBars").default,
  bell: require("./Icons/IcBell").default,
  "bell-slash": require("./Icons/IcBellSlash").default,
  block: require("./Icons/IcBlock").default,
  bolt: require("./Icons/IcBolt").default,
  bullhorn: require("./Icons/IcBullhorn").default,
  calendar: require("./Icons/IcCalendar").default,
  camera: require("./Icons/IcCamera").default,
  chart: require("./Icons/IcChart").default,
  "chart-pie": require("./Icons/IcChartPie").default,
  "chevron-down": require("./Icons/IcChevronDown").default,
  "chevron-left": require("./Icons/IcChevronLeft").default,
  "chevron-right": require("./Icons/IcChevronRight").default,
  "chevron-up": require("./Icons/IcChevronUp").default,
  check: require("./Icons/IcCheck").default,
  "check-circle": require("./Icons/IcCheckCircle").default,
  compas: require("./Icons/IcCompas").default,
  "compas-on-app": require("./Icons/IcCompasApp").default,
  clock: require("./Icons/IcClock").default,
  "clock-outline": require("./Icons/IcClockOutline").default,
  comment: require("./Icons/IcComment").default,
  copy: require("./Icons/IcCopy").default,
  descending: require("./Icons/IcDescending").default,
  diamond: require("./Icons/IcDiamond").default,
  "plus-circle": require("./Icons/IcPlusCircle").default,
  image: require("./Icons/IcImage").default,
  investly: require("./Icons/IcInvestly").default,
  search: require("./Icons/IcSearch").default,
  "times-circle": require("./Icons/IcTimesCircle").default,
  times: require("./Icons/IcTimes").default,
  user: require("./Icons/IcUser").default,
  instagram: require("./Icons/IcInstagram").default,
  linkedin: require("./Icons/IcLinkedIn").default,
  redo: require("./Icons/IcRedo").default,
  wind: require("./Icons/IcWind").default,
  eye: require("./Icons/IcEye").default,
  "eye-slash": require("./Icons/IcEyeSlash").default,
  star: require("./Icons/IcStar").default,
  "info-circle": require("./Icons/IcInfoCircle").default,
  download: require("./Icons/IcDownload").default,
  undo: require("./Icons/IcUndo").default,
  plus: require("./Icons/IcPlus").default,
  "light-bulb": require("./Icons/IcLightBulb").default,
  google: require("./Icons/IcGoogle").default,
  lock: require("./Icons/IcLock").default,
  house: require("./Icons/IcHouse").default,
  file: require("./Icons/IcFile").default,
  unlock: require("./Icons/IcUnlock").default,
  trash: require("./Icons/IcTrash").default,
};

const MyIcon: FC<MyIconProp> = ({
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
      "data-testid": "my-icon",
    }),
    [fill, height, size, width]
  );
  return <IconComponent {...props} {...extendProps} />;
};

export default MyIcon;
