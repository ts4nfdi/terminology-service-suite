import { TabId, TabName, TabNameContext } from "../../../../app";
import * as globals from "../../../../app/globals";
import { EntityTypeName } from "../../../../model/ModelTypeCheck";
import {
  apiArgType,
  entityTypeArgType,
  iriArgType,
  onNavigateToDisambiguateArgType,
  onNavigateToEntityArgType,
  onNavigateToOntologyArgType,
  ontologyIdArgType,
  parameterArgType,
  tabNamesArgType,
} from "../../../../stories/storyArgs";

import { expect, waitFor, within } from "storybook/test";
import { HIERARCHY_WIDGET_DEFAULT_VALUES } from "../../../../api/ols/OlsHierarchyApi";
export const TabWidgetStoryArgTypes = {
  ...apiArgType,
  ...ontologyIdArgType,
  ...iriArgType,
  ...parameterArgType,
  ...entityTypeArgType,
  ...onNavigateToEntityArgType,
  ...onNavigateToOntologyArgType,
  ...onNavigateToDisambiguateArgType,
  ...tabNamesArgType,
};

export const TabWidgetStoryArgs = {
  api: "",
  parameter: "",
  useLegacy: true,
  ontologyId: "",
  entityType: "term" as EntityTypeName,
  iri: "",
  altNamesTab: true,
  hierarchyTab: true,
  crossRefTab: true,
  terminologyInfoTab: true,
  hierarchyPreferredRoots: HIERARCHY_WIDGET_DEFAULT_VALUES.PREFERRED_ROOTS,
  hierarchyKeepExpansionStates:
    HIERARCHY_WIDGET_DEFAULT_VALUES.KEEP_EXPANSION_STATES,
  hierarchyShowSiblingsOnInit:
    HIERARCHY_WIDGET_DEFAULT_VALUES.SHOW_SIBLINGS_ON_INIT,
  onNavigateToEntity: "Console message",
  onNavigateToOntology: "Console message",
  onNavigateToDisambiguate: "Console message",
};

export const DefaultArgs = {
  api: globals.ZBMED_OLS4_API,
  ontologyId: "hp",
  iri: "http://purl.obolibrary.org/obo/HP_0000819",
  useLegacy: true,
} as const;

export const TabWidgetOLS3Args = {
  api: globals.ZBMED_OLS3_API,
  ontologyId: "efo",
  iri: "http://www.ebi.ac.uk/efo/EFO_0009644",
  useLegacy: true,
} as const;

export const TabWidgetOLS4V1Args = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "efo",
  iri: "http://www.ebi.ac.uk/efo/EFO_0009644",
  useLegacy: true,
} as const;

export const TabWidgetOLS4V2Args = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "efo",
  iri: "http://www.ebi.ac.uk/efo/EFO_0009644",
  useLegacy: false,
  parameter: "",
} as const;

export const SelectingDefiningOntologyArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/IAO_0000631",
  entityType: "term",
  parameter: "",
} as const;

export const DefiningOntologyUnavailableArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://identifiers.org/uniprot/Q9VAM9",
  entityType: "term",
  parameter: "",
} as const;

export const TabWidgetLargeArgs = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "ncbitaxon",
  iri: "http://purl.obolibrary.org/obo/NCBITaxon_2489341",
  useLegacy: false,
  parameter: "",
} as const;

export const HiddenTabsArgs = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "ncit",
  iri: "http://purl.obolibrary.org/obo/NCIT_C2984",
  entityType: "term",
  useLegacy: false,
  parameter: "",
  altNamesTab: true,
  hierarchyTab: false,
  crossRefTab: false,
  terminologyInfoTab: false,
  graphViewTab: false,
  termDepictionTab: false,
  entityRelationTab: false,
  entityInfoTab: false,
} as const;

export const CustomTabNamesArgs = {
  api: globals.ZBMED_OLS4_API,
  ontologyId: "hp",
  iri: "http://purl.obolibrary.org/obo/HP_0000819",
  useLegacy: true,
  parameter: "",
  tabNames: {
    synonyms: "Synonyms",
    hierarchy: "Tree",
    crossref: "Mappings",
    ontology: ({ ontologyId }: TabNameContext) =>
      `Info: ${ontologyId?.toUpperCase()}`,
  },
};

/**
 * Serializes `tabNames` into a JS object literal for the HTML-string stories of the js package.
 * JSON.stringify drops functions, therefore function values are inlined via toString().
 */
export const serializeTabNames = (
  tabNames?: Partial<Record<TabId, TabName>>,
): string => {
  if (!tabNames) return "undefined";
  const entries = Object.entries(tabNames).map(
    ([id, name]) =>
      `${JSON.stringify(id)}: ${
        typeof name === "function" ? name.toString() : JSON.stringify(name)
      }`,
  );
  return `{ ${entries.join(", ")} }`;
};

export const commonTabWidgetPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const canvas = within(canvasElement);

  await waitFor(
    async () => {
      const content = canvas.getByTestId("tab");
      await expect(content).toBeInTheDocument();
    },
    {
      timeout: 3000,
    },
  );
};
