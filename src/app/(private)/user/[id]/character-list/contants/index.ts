export interface CharacterPartImagesType {
  hats_and_hair: string;
  heads: string;
  bodies: string;
  extra_accessories: string;
  legs: string;
}

export const DEFAULT_CHARACTER_IMAGE: CharacterPartImagesType = {
  hats_and_hair: "",
  heads: "/heads/default_head_0.png",
  bodies: "/torsos/default_torso_0.png",
  legs: "/legs/default_legs_0.png",
  extra_accessories: "",
};

export const defaultCharacterImage = "images/commons/default_body.png";
