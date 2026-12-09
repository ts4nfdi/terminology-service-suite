import { expect, waitFor, within } from "storybook/test";
import * as globals from "../../../app/globals";
import {
  apiArgType,
  apiKeyArgType,
  classNameArgType,
  edgeLabelArgType,
  entityTypeArgType,
  hierarchyArgType,
  hrefArgType,
  iriArgType,
  onNavigateToArgType,
  onNodeClickArgType,
  ontologyIdReqArgType,
  rootWalkArgType,
  targetIriArgType,
} from "../../../stories/storyArgs";

export const GraphViewWidgetStoryArgTypes = {
  api: {
    ...apiArgType.api,
    options: [...apiArgType.api.options, globals.BIODIVPORTAL_API_ENDPOINT],
  },
  ...apiKeyArgType,
  ...entityTypeArgType,
  backendType: { control: "select", options: ["ols", "ontoportal"] },
  ...iriArgType,
  ...ontologyIdReqArgType,
  ...rootWalkArgType,
  ...hierarchyArgType,
  ...classNameArgType,
  ...targetIriArgType,
  ...edgeLabelArgType,
  ...onNodeClickArgType,
  ...hrefArgType,
  ...onNavigateToArgType,
};

export const GraphViewWidgetStoryArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_24870",
  ontologyId: "chebi",
  rootWalk: false,
  hierarchy: false,
};

export const ChebiIonArgs = {
  api: globals.TIB_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_24870",
  ontologyId: "chebi",
  rootWalk: false,
  hierarchy: false,
  targetIri: "",
};

export const ChebiIonComparisonArgs = {
  ...ChebiIonArgs,
  api: globals.TIB_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_24870",
  targetIri: "http://purl.obolibrary.org/obo/CHEBI_139544",
  ontologyId: "chebi",
  rootWalk: false,
  hierarchy: false,
};

export const ChebiIonRootWalkArgs = {
  ...ChebiIonArgs,
  api: globals.TIB_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_24870",
  ontologyId: "chebi",
  rootWalk: true,
  hierarchy: false,
};

export const ChebiWaterArgs = {
  ...ChebiIonArgs,
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_15377",
  ontologyId: "chebi",
  rootWalk: false,
  hierarchy: false,
};

export const ChebiWaterRootWalkArgs = {
  ...ChebiIonArgs,
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_15377",
  ontologyId: "chebi",
  rootWalk: true,
  hierarchy: false,
};

export const ChebiCaffeineHierarchyArgs = {
  ...ChebiIonArgs,
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_27732",
  ontologyId: "chebi",
  rootWalk: true,
  hierarchy: true,
};

export const WithOnNodeDoubleClickCallbackArgs = {
  ...ChebiIonArgs,
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_27732",
  ontologyId: "chebi",
  rootWalk: true,
  hierarchy: true,
  onNodeClick: (iri: string) => {
    let url = `https://www.ebi.ac.uk/ols4/api/v2/ontologies/chebi/classes/${encodeURIComponent(encodeURIComponent(iri))}?includeObsoleteEntities=true`;
    window.open(url, "_blank")?.focus();
  },
};

export const ChebiCaffeineHierarchyWithComparisonArgs = {
  ...ChebiIonArgs,
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_27732",
  targetIri: "http://purl.obolibrary.org/obo/CHEBI_30151",
  ontologyId: "chebi",
  rootWalk: true,
  hierarchy: true,
};

export const ChebiIonAndIonRadicalWithComparisonArgs = {
  ...ChebiIonArgs,
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/CHEBI_24870",
  targetIri: "http://purl.obolibrary.org/obo/CHEBI_36875",
  ontologyId: "chebi",
  rootWalk: true,
  hierarchy: true,
};

export const GraphWithGermanLabelArgs = {
  api: globals.TIB_API_ENDPOINT,
  iri: "https://database.factgrid.de/entity/Q692839",
  ontologyId: "ohdab",
  rootWalk: true,
  hierarchy: true,
  targetIri: "",
  parameter: "lang=de",
  edgeLabel: "OhdAB-Kategorie",
};

export const GraphWithGermanLabelWithComparisonArgs = {
  api: globals.TIB_API_ENDPOINT,
  iri: "https://database.factgrid.de/entity/Q522817",
  targetIri: "https://database.factgrid.de/entity/Q522788",
  ontologyId: "ohdab",
  rootWalk: true,
  hierarchy: true,
  parameter: "lang=de",
  edgeLabel: "OhdAB-Kategorie",
};

export const commonGraphViewWidgetPlay = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const canvas = within(canvasElement);

  await waitFor(
    async () => {
      const content = canvas.getByTestId("graph-widget");
      await expect(content).toBeInTheDocument();
    },
    {
      timeout: 3000,
    },
  );
};

export const OntoPortalGraphArgs = {
  api: globals.BIODIVPORTAL_API_ENDPOINT,
  backendType: "ontoportal",
  apiKey: "",
  iri: "https://w3id.org/dfgfo/2024/111-03",
  ontologyId: "DFGFO",
  entityType: "class",
  rootWalk: false,
  hierarchy: false,
} as const;

export const OntoPortalComparisonArgs = {
  ...OntoPortalGraphArgs,
  targetIri: "https://w3id.org/dfgfo/2024/124-01",
  rootWalk: true,
  hierarchy: true,
} as const;
