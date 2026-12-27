import { PatternType } from "./fabricsReference";
import { Filter } from "./util/FabricTable";

export type Version = {
  id: string;
  name: string;
  description: string;
  filter?: Filter;
};

export const versions: Version[] = [
  {
    id: "alsciaucat-plaids-vanilla-all",
    name: "Alsciaucat's Plaids",
    description: "Alsciaucat's plaids & coordinating colors",
    filter: {
      includeStylesExpanded: false,
    },
  },
  {
    id: "alsciaucat-plaids-styles-expanded-all",
    name: "Alsciaucat's Plaids (Styles Expanded)",
    description:
      "Alsciaucat's plaids & coordinating colors (with Styles Expanded tags)",
    filter: {
      includeStylesExpanded: true,
    },
  },
  {
    id: "alsciaucat-plaids-vanilla-patterns-only",
    name: "Alsciaucat's Plaids (Patterns only)",
    description: "Alsciaucat's plaids (without coordinating colors)",
    filter: {
      includeStylesExpanded: false,
      patternType: PatternType.Plaid,
    },
  },
  {
    id: "alsciaucat-plaids-styles-expanded-patterns-only",
    name: "Alsciaucat's Plaids (Patterns only, Styles Expanded)",
    description:
      "Alsciaucat's plaids (without coordinating colors) (with Styles Expanded tags)",
    filter: {
      includeStylesExpanded: true,
      patternType: PatternType.Plaid,
    },
  },
];
