import { expect, waitFor } from "storybook/test";
import * as globals from "../../../app/globals";

import {
  apiArgType,
  hasTitleArgType,
  hiddenSectionsArgType,
  onNavigateToDisambiguateArgType,
  onNavigateToEntityArgType,
  onNavigateToOntologyArgType,
  ontologyIdReqArgType,
  parameterArgType,
  rightColumnSectionsArgType,
  showBadgesArgType,
  useLegacyArgType,
} from "../../../stories/storyArgs";

export const OntologyInfoWidgetStoryArgTypes = {
  ...apiArgType,
  ...hasTitleArgType,
  ...hiddenSectionsArgType,
  ...ontologyIdReqArgType,
  ...parameterArgType,
  ...rightColumnSectionsArgType,
  ...showBadgesArgType,
  ...useLegacyArgType,
  ...onNavigateToEntityArgType,
  ...onNavigateToOntologyArgType,
  ...onNavigateToDisambiguateArgType,
};

export const OntologyInfoWidgetStoryArgs = {
  api: "",
  useLegacy: true,
  ontologyId: "",
  hasTitle: true,
  showBadges: true,
  parameter: "",
  onNavigateToEntity: "Console message",
  onNavigateToOntology: "Console message",
  onNavigateToDisambiguate: "Console message",
  hiddenSections: "",
  rightColumnSections: "",
};

export const OntologyInfoWidget1Args = {
  api: globals.ZBMED_OLS4_API,
  ontologyId: "atc",
};

export const OntologyInfoWidget2Args = {
  api: globals.ZBMED_OLS4_API,
  ontologyId: "ncit",
};

export const OntologyInfoWidgetOLS4APIArgs = {
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "mp", // "uberon" is also good for demonstration
};

export const NavigateToEBIPageArgs = {
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "afo",
  onNavigateToEntity: "Navigate to EBI page",
  onNavigateToOntology: "Navigate to EBI page",
  onNavigateToDisambiguate: "Navigate to EBI page",
};

export const OntologyInfoWidgetUberon = {
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "uberon",
  hasTitle: true,
  showBadges: true,
};

export const OntologyInfoWidgetOhdab = {
  api: globals.TIB_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "ohdab",
};

/**
 * Checks that the IRI links are styled as links (issue #390), so they
 * do not look like plain text when the host app resets the link color.
 */
export const ontologyInfoLinksPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  await waitFor(
    async () => {
      const ontologyIri = canvasElement.querySelector("#ontologyIri");
      await expect(ontologyIri).toBeInTheDocument();
      await expect(ontologyIri).toHaveClass("clickable");
    },
    {
      timeout: 3000,
    },
  );

  const versionIri = canvasElement.querySelector("#versionIri");
  if (versionIri) {
    await expect(versionIri).toHaveClass("clickable");
  }
};

export const OntologyInfoHiddenSectionsArgs = {
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "mp",
  // mixes the ways a section can be named: shown title, title with colon,
  // id of a fixed section and last part of an annotation IRI
  hiddenSections: "Contributor, Last loaded:, versionIri, logo, description",
};

export const OntologyInfoUberonHiddenSectionsArgs = {
  api: globals.EBI_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "uberon",
  // section titles as they are shown in the widget
  hiddenSections:
    "Ontology IRI, Version IRI, Last loaded, Logo, Source, Contributor, SVN repository, Mailing list, Has obo_format_version, Treat-xrefs-as-equivalent, Treat-xrefs-as-has-subclass, Treat-xrefs-as-is a, Treat-xrefs-as-reverse-genus-differentia",
};

/**
 * Checks that the sections listed in hiddenSections are not rendered,
 * while the other sections still are.
 */
export const ontologyInfoHiddenSectionsPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const titles = () =>
    Array.from(canvasElement.querySelectorAll(".ontology-info-content b")).map(
      (b) => b.textContent,
    );

  await waitFor(
    async () => {
      await expect(titles()).toContain("Creator:");
    },
    { timeout: 5000 },
  );

  for (const hidden of [
    "Contributor:",
    "Last loaded:",
    "Version IRI:",
    "Logo:",
    "Description:",
  ]) {
    await expect(titles()).not.toContain(hidden);
  }
  for (const shown of ["Ontology IRI:", "Version:", "Number of classes:"]) {
    await expect(titles()).toContain(shown);
  }
};

export const OntologyInfoRightColumnSectionsArgs = {
  api: globals.TIB_API_ENDPOINT,
  useLegacy: false,
  ontologyId: "oeo",
  // section titles as they are shown in the widget
  rightColumnSections: "Contributor, Creator, Description",
};

/**
 * Checks that the sections listed in rightColumnSections are shown in the
 * right column (and only there), while the other sections stay on the left.
 */
export const ontologyInfoRightColumnSectionsPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const titles = (selector: string) =>
    Array.from(canvasElement.querySelectorAll(`${selector} b`)).map(
      (b) => b.textContent,
    );

  await waitFor(
    async () => {
      await expect(titles(".ontology-info-column-right")).toContain(
        "Contributor:",
      );
    },
    { timeout: 5000 },
  );

  // sorted, because the right column keeps the widget's order,
  // not the order of rightColumnSections
  await expect(titles(".ontology-info-column-right").sort()).toEqual([
    "Contributor:",
    "Creator:",
    "Description:",
  ]);

  const mainTitles = titles(".ontology-info-column-main");
  await expect(mainTitles).toContain("Ontology IRI:");
  await expect(mainTitles).not.toContain("Contributor:");
  await expect(mainTitles).not.toContain("Creator:");
  await expect(mainTitles).not.toContain("Description:");
};
