import { expect, waitFor } from "storybook/test";
import * as globals from "../../../app/globals";
import {
  apiArgType,
  entityRelationsHiddenSectionsArgType,
  entityRelationsRightColumnSectionsArgType,
  entityTypeArgType,
  hasTitleArgType,
  iriArgType,
  onNavigateToDisambiguateArgType,
  onNavigateToEntityArgType,
  onNavigateToOntologyArgType,
  ontologyIdArgType,
  parameterArgType,
  showBadgesArgType,
} from "../../../stories/storyArgs";

export const EntityRelationsWidgetStoryArgTypes = {
  ...apiArgType,
  ...hasTitleArgType,
  ...entityTypeArgType,
  ...iriArgType,
  ...parameterArgType,
  ...ontologyIdArgType,
  ...showBadgesArgType,
  ...onNavigateToEntityArgType,
  ...onNavigateToOntologyArgType,
  ...onNavigateToDisambiguateArgType,
  ...entityRelationsHiddenSectionsArgType,
  ...entityRelationsRightColumnSectionsArgType,
};

export const EntityRelationsWidgetStoryArgs = {
  api: "https://semanticlookup.zbmed.de/api/",
  iri: "",
  ontologyId: "",
  entityType: "term",
  hasTitle: true,
  showBadges: true,
  parameter: "",
  onNavigateToEntity: "Console message",
  onNavigateToOntology: "Console message",
  onNavigateToDisambiguate: "Console message",
  hiddenSections: "",
  rightColumnSections: "",
} as const;

export const SubEntityOfArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "agro",
  iri: "http://purl.obolibrary.org/obo/AGRO_00000002",
} as const;

export const AllValuesFromArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "go",
  iri: "http://purl.obolibrary.org/obo/BFO_0000004",
} as const;

export const DifferentFromArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "individual",
  ontologyId: "bco",
  iri: "http://purl.obolibrary.org/obo/IAO_0000120",
} as const;

export const EquivalentToArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "go",
  iri: "http://purl.obolibrary.org/obo/GO_0048021",
} as const;

export const SingleValueArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "bfo",
  iri: "http://purl.obolibrary.org/obo/BFO_0000001",
} as const;

export const InverseOfArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "property",
  ontologyId: "ro",
  iri: "http://purl.obolibrary.org/obo/RO_0000057",
} as const;

export const PropertyChainArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "property",
  ontologyId: "ro",
  iri: "http://purl.obolibrary.org/obo/RO_0002170",
} as const;

export const InstancesArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "iao",
  iri: "http://purl.obolibrary.org/obo/IAO_0000078",
} as const;

export const AxiomsArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "aism",
  iri: "http://purl.obolibrary.org/obo/UBERON_0000006",
} as const;

export const QualifiedCardinalityArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "foodon",
  iri: "http://purl.obolibrary.org/obo/FOODON_00003382",
} as const;

export const NavigateToEBIPageArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "individual",
  ontologyId: "bco",
  iri: "http://purl.obolibrary.org/obo/IAO_0000120",
  onNavigateToEntity: "Navigate to EBI page",
  onNavigateToOntology: "Navigate to EBI page",
  onNavigateToDisambiguate: "Navigate to EBI page",
} as const;

/** "Heart" has the sections "Disjoint with", "Equivalent to" and a long "Subclass of". */
const HeartArgs = {
  api: globals.EBI_API_ENDPOINT,
  entityType: "term",
  ontologyId: "uberon",
  iri: "http://purl.obolibrary.org/obo/UBERON_0000948",
} as const;

export const HiddenSectionsArgs = {
  ...HeartArgs,
  // a section can be named by its shown title or by its id
  hiddenSections: "Disjoint with, equivalentTo",
} as const;

export const RightColumnSectionsArgs = {
  ...HeartArgs,
  rightColumnSections: "Subclass of",
} as const;

/**
 * The section titles of the widget (e.g. "Subclass of"), in the order shown.
 */
function getSectionTitles(container: Element | null): string[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll(".euiFlexItem > b")).map(
    (b) => b.textContent ?? "",
  );
}

/**
 * Checks that the sections listed in hiddenSections are not rendered,
 * while the other sections still are.
 */
export const entityRelationsHiddenSectionsPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const titles = () => getSectionTitles(canvasElement);

  await waitFor(
    async () => {
      await expect(titles()).toContain("Subclass of");
    },
    { timeout: 10000 },
  );

  await expect(titles()).toEqual(["Subclass of"]);
};

/**
 * Checks that the sections listed in rightColumnSections are shown in the
 * right column (and only there), while the other sections stay on the left.
 */
export const entityRelationsRightColumnSectionsPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const rightTitles = () =>
    getSectionTitles(
      canvasElement.querySelector(
        '[data-testid="entity-relations-right-column"]',
      ),
    );
  const mainTitles = () =>
    getSectionTitles(canvasElement.querySelector(".tss-section-column-main"));

  await waitFor(
    async () => {
      await expect(rightTitles()).toContain("Subclass of");
    },
    { timeout: 10000 },
  );

  await expect(rightTitles()).toEqual(["Subclass of"]);
  await expect(mainTitles()).toEqual(["Disjoint with", "Equivalent to"]);
};
