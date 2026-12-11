import type { AlternativeNameTabWidgetPresentationProps } from "../../../../../app";
import * as globals from "../../../../../app/globals";
import {
  apiArgType,
  classNameArgType,
  entityTypeArgType,
  iriArgType,
  ontologyIdArgType,
  parameterArgType,
  useLegacyArgType,
} from "../../../../../stories/storyArgs";

export const AlternativeNameTabWidgetStoryArgTypes = {
  ...apiArgType,
  ...iriArgType,
  ...ontologyIdArgType,
  ...entityTypeArgType,
  ...parameterArgType,
  ...useLegacyArgType,
  ...classNameArgType,
};

export const AlternativeNameTabWidgetStoryArgs = {
  api: "",
  useLegacy: true,
  iri: "",
  ontologyId: "",
  entityType: "term",
  className: "",
  parameter: "",
} as const;

export const AlternativeNameTabWidget1Args = {
  iri: "http://purl.obolibrary.org/obo/NCIT_C2985",
  api: globals.ZBMED_OLS4_API,
  entityType: "term",
  ontologyId: "ncit",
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

/**
 * Points at a host that does not answer, so the tab shows the error message
 * instead of its empty state.
 */
export const RequestFailedArgs = {
  api: "https://example.com/nonexistent/",
  iri: "http://purl.obolibrary.org/obo/NCIT_C2985",
  entityType: "term",
  ontologyId: "ncit",
  parameter: "",
} as const;

/**
 * Props for the Loading state story. It shows the presentation of the widget
 * directly, so the state does not depend on a server.
 */
export const AlternativeNameTabLoadingProps: AlternativeNameTabWidgetPresentationProps =
  {
    synonyms: [],
    isLoading: true,
  };
