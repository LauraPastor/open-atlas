import type {
  Civilisation,
  CivilisationDetails,
} from "../../../../types/civilisation";

import { mesopotamiaDetails } from "./mesopotamia";

export const civilisationDetails: Partial<
  Record<string, Omit<CivilisationDetails, keyof Civilisation>>
> = {
  mesopotamia: mesopotamiaDetails,
};
