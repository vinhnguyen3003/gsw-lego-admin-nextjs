import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { GetAllCategoryResponse } from "@/types/category/category.response";
import { CharacterType } from "@/types/user/user.type";

import { RenderFullCharacterScreen } from "../components/RenderFullCharacterScreen";
import { RenderImageCharacter } from "../components/RenderImageCharacter";

export const characterTableColumns = (
  categoryList: GetAllCategoryResponse,
): Column[] => {
  return [
    { title: "Character name", value: "name" },
    {
      title: "Image",
      value: "",
      render: (_, row: CharacterType) => (
        <RenderImageCharacter characterItem={row} categoryList={categoryList} />
      ),
    },
    {
      title: "Action",
      value: "image",
      render: (_, row: CharacterType) => (
        <RenderFullCharacterScreen
          characterItem={row}
          categoryList={categoryList}
        />
      ),
    },
    { title: "Created time", value: "createdAt" },
  ];
};
