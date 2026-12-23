import { expect, waitFor } from "storybook/test";
import * as globals from "../../../app/globals";
import { TIB_API_ENDPOINT } from "../../../app/globals";
import { EntityTypeName } from "../../../model/ModelTypeCheck";
import {
  apiArgType,
  entityInfoHiddenSectionsArgType,
  entityInfoRightColumnSectionsArgType,
  entityTypeArgType,
  hasTitleArgType,
  iriArgType,
  onNavigateToDisambiguateArgType,
  onNavigateToEntityArgType,
  onNavigateToOntologyArgType,
  ontologyIdArgType,
  parameterArgType,
  showBadgesArgType,
  useLegacyArgType,
} from "../../../stories/storyArgs";

export const EntityInfoWidgetStoryArgTypes = {
  ...apiArgType,
  ...hasTitleArgType,
  ...ontologyIdArgType,
  ...entityTypeArgType,
  ...parameterArgType,
  ...showBadgesArgType,
  ...useLegacyArgType,
  ...iriArgType,
  ...onNavigateToEntityArgType,
  ...onNavigateToOntologyArgType,
  ...onNavigateToDisambiguateArgType,
  ...entityInfoHiddenSectionsArgType,
  ...entityInfoRightColumnSectionsArgType,
};

export const EntityInfoWidgetStoryArgs = {
  api: globals.ZBMED_OLS4_API,
  iri: "",
  useLegacy: true,
  ontologyId: "",
  entityType: "term" as EntityTypeName,
  hasTitle: true,
  showBadges: true,
  parameter: "",
  onNavigateToEntity: "Console message",
  onNavigateToOntology: "Console message",
  onNavigateToDisambiguate: "Console message",
  hiddenSections: "",
  rightColumnSections: "",
};

export const TermInfoWidgetArgs = {
  ...EntityInfoWidgetStoryArgs,
  iri: "http://purl.obolibrary.org/obo/NCIT_C2985",
  entityType: "term" as EntityTypeName,
  ontologyId: "ncit",
  hasTitle: true,
};

export const PropertyInfoWidgetArgs = {
  ...EntityInfoWidgetStoryArgs,
  iri: "http://www.w3.org/2004/02/skos/core#altLabel",
  entityType: "property" as EntityTypeName,
  ontologyId: "mesh",
};

export const IndividualInfoWidgetArgs = {
  ...EntityInfoWidgetStoryArgs,
  iri: "https://openenergyplatform.org/ontology/oeo/OEO_00020163",
  entityType: "individual" as EntityTypeName,
  ontologyId: "oeo",
  api: globals.TIB_API_ENDPOINT,
};

export const InfoWidgetBadgesArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  entityType: "class" as EntityTypeName,
  iri: "http://purl.obolibrary.org/obo/UBERON_0000006",
  ontologyId: "uberon",
};

export const OptionalEntityTypeLegacyAPIArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.ZBMED_OLS4_API,
  iri: "http://purl.obolibrary.org/obo/NCIT_C88403",
};

export const InfoWidgetDomainArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  iri: "http://purl.obolibrary.org/obo/NCIT_R89",
  entityType: "property" as EntityTypeName,
  ontologyId: "ncit",
};

export const InfoWidgetRangeArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  iri: "http://purl.obolibrary.org/obo/RO_0002029",
  entityType: "property" as EntityTypeName,
  ontologyId: "ro",
};

export const InfoWidgetPropertyAssertionArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  iri: "http://purl.obolibrary.org/obo/ENVO_01001569",
  entityType: "individual" as EntityTypeName,
  ontologyId: "envo",
};

export const InfoWidgetPropertyCharacteristicsArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  iri: "http://purl.obolibrary.org/obo/MICRO_0001603",
  entityType: "property" as EntityTypeName,
  ontologyId: "micro",
};

export const NavigateToEBIPageArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  iri: "http://purl.obolibrary.org/obo/ENVO_01001569",
  onNavigateToEntity: "Navigate to EBI page",
  onNavigateToOntology: "Navigate to EBI page",
  onNavigateToDisambiguate: "Navigate to EBI page",
  entityType: "individual" as EntityTypeName,
  ontologyId: "envo",
};
export const SkosmosImportArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: globals.ZBMED_OLS4_API,
  useLegacy: true,
  iri: "http://id.loc.gov/vocabulary/iso639-1/zh",
};

export const MathFormularRepresentationArgs = {
  ...EntityInfoWidgetStoryArgs,
  api: TIB_API_ENDPOINT,
  useLegacy: false,
  iri: "https://portal.mardi4nfdi.de/entity/Q6674140",
  ontologyId: "mathmoddb",
};

export const InfoWidgetHiddenSectionsArgs = {
  ...TermInfoWidgetArgs,
  // mixes the ways a section can be named: shown title (with or without the
  // colon, underscores and double spaces), id of a fixed section
  hiddenSections:
    "subsets, ALT DEFINITION:, Has SeroNet Authorized Value, Is Value For GDC Property, Legacy Concept Name, Maps To",
};

/**
 * The section titles of the widget (e.g. "Synonyms:"), not the bold labels
 * inside the values (e.g. axioms of a description).
 */
function getSectionTitles(container: Element | null): string[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(".euiFlexItem > b, .euiFlexItem > span > b"),
  ).map((b) => b.textContent ?? "");
}

/**
 * Checks that the sections listed in hiddenSections are not rendered,
 * while the other sections still are.
 */
export const entityInfoHiddenSectionsPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const titles = () => getSectionTitles(canvasElement);

  await waitFor(
    async () => {
      await expect(titles()).toContain("Synonyms:");
    },
    { timeout: 5000 },
  );

  for (const hidden of [
    "In Subsets:",
    "ALT DEFINITION:",
    "Has  Sero Net  Authorized_ Value:",
    "Is  Value  For_GDC_ Property:",
    "Legacy  Concept  Name:",
    "Maps  To:",
  ]) {
    await expect(titles()).not.toContain(hidden);
  }
  for (const shown of ["Label:", "Description:", "Synonyms:", "Code:"]) {
    await expect(titles()).toContain(shown);
  }
};

export const InfoWidgetRightColumnSectionsArgs = {
  ...TermInfoWidgetArgs,
  // section titles as they are shown in the widget
  rightColumnSections: "Synonyms, In Subsets",
};

/**
 * Checks that the sections listed in rightColumnSections are shown in the
 * right column (and only there), while the other sections stay on the left.
 */
export const entityInfoRightColumnSectionsPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const rightTitles = () =>
    getSectionTitles(
      canvasElement.querySelector('[data-testid="entity-info-right-column"]'),
    );
  const mainTitles = () =>
    getSectionTitles(canvasElement.querySelector(".tss-section-column-main"));

  await waitFor(
    async () => {
      await expect(rightTitles()).toContain("Synonyms:");
    },
    { timeout: 5000 },
  );

  // sorted, because the right column keeps the widget's order,
  // not the order of rightColumnSections
  await expect(rightTitles().sort()).toEqual(["In Subsets:", "Synonyms:"]);

  await expect(mainTitles()).toContain("Label:");
  await expect(mainTitles()).toContain("Description:");
  await expect(mainTitles()).not.toContain("Synonyms:");
  await expect(mainTitles()).not.toContain("In Subsets:");
};
