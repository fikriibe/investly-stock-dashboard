import { MyText } from "@components/atoms";
import React, { FC } from "react";

type ItemListProp = {
  position?: string;
  name?: string;
};

type ExecutiveSectionProp = {
  // TODO: CHANGE TYPE
  leaders?: any[];
  commissioners?: any[];
  loadingLeader?: boolean;
  loadingCommissioner?: boolean;
  onLeaderRefresh?: () => void;
  onCommissionerRefresh?: () => void;
};

type ContentProps = {
  title: string;
  // TODO: CHANGE TYPE
  data?: any[];
  loading?: boolean;
  onRefresh?: () => void;
};

// TODO: REMOVE DUMMY
const dummy = [
  {
    position: "President Director",
    name: "Pandu",
  },
  {
    position: "Vice President Director",
    name: "Pandu",
  },
  {
    position: "CEO",
    name: "Pandu",
  },
];

const ExcecutiveSection: FC<ExecutiveSectionProp> = ({
  leaders,
  commissioners,
}) => {
  return (
    <div className="border border-neutral-600 rounded-[12px] p-4">
      <MyText variant="heading-md">Executives</MyText>
      <ContentList title="Corporate Leaders" data={leaders} />
      <ContentList title="Commissioners" data={commissioners} />
    </div>
  );
};

//#region CHILD COMPONENT
const ContentList: FC<ContentProps> = ({ title }) => {
  // TODO: ADD EMPTY COMPONENT && LOADING COMPONENT
  return (
    <div className="border border-neutral-600 rounded-[12px]  mt-4">
      <MyText variant="heading-md" containerStyle="p-4">
        {title}
      </MyText>
      <Header />
      {dummy.map(({ name, position }, idx) => (
        <ItemList position={position} name={name} key={idx} />
      ))}
    </div>
  );
};

const Header = () => {
  return (
    <div className="grid grid-cols-2 px-4 py-3 border-t border-neutral-700">
      <MyText variant="paragraph-sm" color="text-neutral-500">
        Position
      </MyText>
      <MyText variant="paragraph-sm" color="text-neutral-500">
        Name
      </MyText>
    </div>
  );
};

const ItemList: FC<ItemListProp> = ({ name, position }) => {
  return (
    <div className="grid grid-cols-2 p-4 border-t border-neutral-700">
      <MyText color="text-neutral-400">{position ?? "-"}</MyText>
      <MyText>{name ?? "-"}</MyText>
    </div>
  );
};
//#endregion

export default ExcecutiveSection;
