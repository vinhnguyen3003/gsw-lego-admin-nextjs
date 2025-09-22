import { GetAllCategoryResponse } from "@/types/category/category.response";
import { ItemType } from "@/types/user/user.type";

export const resultDisplayImageByItems = (
  categoryList: GetAllCategoryResponse,
  items: ItemType[],
) => {
  return categoryList.rows.reduce(
    (acc, cat) => {
      const found = items.find((item) => item.categoryId === cat._id);
      acc[cat.name] = found ? found.image.display : "";
      return acc;
    },
    {} as Record<string, string>,
  );
};
