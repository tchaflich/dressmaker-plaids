export enum VanillaFabricTags {
  Casual = "Casual",
  Cool = "Cool",
  Cute = "Cute",
  Daywear = "Daywear",
  Eclectic = "Eclectic",
  Elaborate = "Elaborate",
  Elegant = "Elegant",
  Eveningwear = "Eveningwear",
  Flowers = "Flowers",
  Formal = "Formal",
  Glamour = "Glamour",
  Gothic = "Gothic",
  Patterned = "Patterned",
  Playful = "Playful",
  Professional = "Professional",
  Risque = "Risqué", // todo figure out the accent
  Romantic = "Romantic",
  Sheer = "Sheer",
  Shimmering = "Shimmering",
  Simple = "Simple",
  Uncomfortable = "Uncomfortable",
  Warm = "Warm",
  Workwear = "Workwear",
}

// todo: SE

enum VanillaFabricType {
  Burlap = "Burlap",
  Cotton = "Cotton",
  Lace = "Lace",
  Linen = "Linen",
  Sequin = "Sequin",
  Silk = "Silk",
  Velvet = "Velvet",
  Wool = "Wool",
}

export const cotton = {
  fabricType: VanillaFabricType.Cotton,
  cost: 20,
  unlockLevel: 1,
  defaultTags: {
    [VanillaFabricTags.Workwear]: 50,
    [VanillaFabricTags.Casual]: 50,
    [VanillaFabricTags.Cool]: 25,
    [VanillaFabricTags.Daywear]: 50,
    // simple: 80 for coordinates, 25 for plaids? todo check vanilla plaids
    // patterned: 0 for coordinates, 50 for plaids?
  },
};

export const wool = {
  fabricType: VanillaFabricType.Wool,
  cost: 20,
  unlockLevel: 2,
  defaultTags: {
    defaultTags: {
      [VanillaFabricTags.Workwear]: 50,
      [VanillaFabricTags.Casual]: 50,
      [VanillaFabricTags.Warm]: 25,
      [VanillaFabricTags.Daywear]: 50,
      // simple: 80 for coordinates, 25 for plaids? todo check vanilla plaids
      // patterned: 0 for coordinates, 50 for plaids?
    },
  },
};
