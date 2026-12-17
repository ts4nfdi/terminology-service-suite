import type { TermDepictionPresentationProps } from "../../../app";
import * as globals from "../../../app/globals";
import {
  apiArgType,
  iriArgType,
  ontologyIdReqArgType,
  useLegacyArgType,
} from "../../../stories/storyArgs";

export const TermDepictionWidgetStoryArgTypes = {
  ...apiArgType,
  ...iriArgType,
  ...ontologyIdReqArgType,
  ...useLegacyArgType,
};

export const TermDepictionWidgetStoryArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "",
  ontologyId: "",
  useLegacy: false,
};

export const TermDepictionWidgetExampleArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/UBERON_0001443",
  ontologyId: "uberon",
  useLegacy: false,
};

export const TermDepictionWidget3DArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/UBERON_0002048",
  ontologyId: "uberon",
  useLegacy: false,
};

export const ColiConcAPIGatewayDepictionArgs = {
  api: globals.GATEWAY_API_OLS_ENDPOINT,
  iri: "https://nomenclature.info/nom/5254",
  ontologyId: "http://bartoc.org/en/node/1232",
  useLegacy: true,
};

export const IconclassAPIGatewayDepictionArgs = {
  api: globals.GATEWAY_API_OLS_ENDPOINT,
  iri: "https://iconclass.org/25F",
  ontologyId: "https://test.iconclass.org/",
  useLegacy: true,
};

/**
 * Props for the state stories (Loading and Error). They show the presentation
 * of the widget directly, so the state does not depend on a server.
 */
const termDepictionStateProps: TermDepictionPresentationProps = {};

/** The widget while the data is loading. */
export const TermDepictionLoadingProps: TermDepictionPresentationProps = {
  ...termDepictionStateProps,
  isLoading: true,
};

/** The widget after the request to the server failed. */
export const TermDepictionErrorProps: TermDepictionPresentationProps = {
  ...termDepictionStateProps,
  error: new Error("Request failed"),
};
