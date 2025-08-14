import clsx from "clsx";
import { ReactNode } from "react";

export type AlignItemsType = "start" | "center" | "end" | "stretch";
export type JustifyContentType =
  | "start"
  | "center"
  | "between"
  | "around"
  | "end";

export type DirectionFlex = "row" | "column";

export interface FlexLayoutProps {
  children?: ReactNode;
  direction?: DirectionFlex;
  className?: string;
  alignItems?: AlignItemsType;
  justifyContent?: JustifyContentType;
  gap?: string;
  backgroundColor?: string;
  onClick?: () => void;
}

const getAlignmentClass = (
  alignItems?: AlignItemsType,
  justifyContent?: JustifyContentType,
) => {
  return clsx(
    alignItems && `items-${alignItems}`,
    justifyContent && `justify-${justifyContent}`,
  );
};

const getFlexLayout = (direction: DirectionFlex) => {
  switch (direction) {
    case "column":
      return "flex flex-col";
    case "row":
      return "flex flex-row";
    default:
      return "";
  }
};

export const FlexLayout = (props: FlexLayoutProps) => {
  const {
    children,
    direction = "row",
    className,
    alignItems,
    justifyContent,
    backgroundColor,
    gap,
    onClick,
  } = props;

  return (
    <div
      className={clsx(
        getFlexLayout(direction),
        getAlignmentClass(alignItems, justifyContent),
        gap,
        backgroundColor,
        className,
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
