"use client";

import { SidebarProps } from "..";
import { RenderMenuLevel } from "../RenderMenuLevel";

export const renderMenu = (items: SidebarProps[], level = 0) => {
  return <RenderMenuLevel items={items} level={level} />;
};
