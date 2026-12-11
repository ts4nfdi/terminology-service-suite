import { HIERARCHY_WIDGET_DEFAULT_VALUES } from "../../../api/ols/OlsHierarchyApi";
import * as globals from "../../../app/globals";
import {
  apiArgType,
  entityTypeArgType,
  graphHierarchyArgType,
  hierarchyKeepExpansionStatesArgType,
  hierarchyPreferredRootsArgType,
  hierarchyShowSiblingsOnInitArgType,
  hierarchyWrapArgType,
  iriArgType,
  onNavigateToDisambiguateArgType,
  onNavigateToEntityArgType,
  onNavigateToOntologyArgType,
  ontologyIdArgType,
  parameterArgType,
  showComparisonTitleInHeaderArgType,
  showHeaderArgType,
  tabNamesArgType,
  termLinkArgType,
  useLegacyArgType,
} from "../../../stories/storyArgs";
import "../../../style/ts4nfdiStyles/ts4nfdiMetadataStyle.css";

export const MetadataWidgetStoryArgTypes = {
  ...apiArgType,
  ...iriArgType,
  ...entityTypeArgType,
  ...ontologyIdArgType,
  ...onNavigateToEntityArgType,
  ...onNavigateToOntologyArgType,
  ...onNavigateToDisambiguateArgType,
  ...parameterArgType,
  ...useLegacyArgType,
  ...hierarchyWrapArgType,
  ...hierarchyPreferredRootsArgType,
  ...hierarchyKeepExpansionStatesArgType,
  ...hierarchyShowSiblingsOnInitArgType,
  ...graphHierarchyArgType,
  ...termLinkArgType,
  ...showHeaderArgType,
  ...showComparisonTitleInHeaderArgType,
  ...tabNamesArgType,
};

export const MetadataWidgetStoryArgs = {
  api: "",
  useLegacy: true,
  ontologyId: "",
  entityType: "term",
  iri: "",
  termLink: "",
  altNamesTab: true,
  hierarchyTab: true,
  crossRefTab: true,
  terminologyInfoTab: true,
  graphViewTab: true,
  termDepictionTab: true,
  hierarchyPreferredRoots: HIERARCHY_WIDGET_DEFAULT_VALUES.PREFERRED_ROOTS,
  hierarchyKeepExpansionStates:
    HIERARCHY_WIDGET_DEFAULT_VALUES.KEEP_EXPANSION_STATES,
  hierarchyShowSiblingsOnInit:
    HIERARCHY_WIDGET_DEFAULT_VALUES.SHOW_SIBLINGS_ON_INIT,
  onNavigateToEntity: "Console message",
  onNavigateToOntology: "Console message",
  onNavigateToDisambiguate: "Console message",
  hierarchyWrap: HIERARCHY_WIDGET_DEFAULT_VALUES.WRAP,
  parameter: "",
  showHeader: true,
  className: "ts4nfdi-metadata-style",
} as const;

export const MetadataWidget1Args = {
  api: globals.ZBMED_OLS4_API,
  ontologyId: "uberon",
  iri: "http://purl.obolibrary.org/obo/UBERON_0001443",
  entityType: "term",
  hierarchyWrap: true,
  copyButton: "right",
} as const;

export const OLS3Args = {
  api: globals.ZBMED_OLS3_API,
  ontologyId: "ncit",
  iri: "http://purl.obolibrary.org/obo/NCIT_C2984",
  entityType: "term",
} as const;

export const OLS4V1Args = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "ncit",
  iri: "http://purl.obolibrary.org/obo/NCIT_C2984",
  entityType: "term",
} as const;

export const OLS4V2Args = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "ncit",
  iri: "http://purl.obolibrary.org/obo/NCIT_C2984",
  entityType: "term",
  useLegacy: false,
  parameter: "",
  initialSelectedTab: "ontology",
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

export const DefinedByAlsoAppearsInWidgetsArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/HP_0000819",
  ontologyId: "efo",
} as const;

export const HiddenTabsArgs = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "uberon",
  iri: "http://purl.obolibrary.org/obo/UBERON_0001443",
  entityType: "term",
  useLegacy: false,
  parameter: "",
  altNamesTab: false,
  hierarchyTab: false,
  crossRefTab: false,
  terminologyInfoTab: false,
  graphViewTab: false,
  termDepictionTab: false,
  entityRelationTab: false,
  entityInfoTab: false,
} as const;

export const TermAsLinkArgs = {
  api: globals.EBI_API_ENDPOINT,
  iri: "http://purl.obolibrary.org/obo/HP_0000819",
  ontologyId: "efo",
  termLink:
    "https://www.ebi.ac.uk/ols4/ontologies/efo/classes/http%253A%252F%252Fpurl.obolibrary.org%252Fobo%252FHP_0000819",
} as const;

export const ShowComparisonInputFieldArgs = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "chebi",
  iri: "http://purl.obolibrary.org/obo/CHEBI_27594",
  entityType: "term",
  hierarchyWrap: true,
  copyButton: "right",
  enableComparisonMode: true,
  showComparisonTitleInHeader: true,
  targetIri: "http://purl.obolibrary.org/obo/CHEBI_18248",
  rootWalk: true,
  graphHierarchy: true,
} as const;

export const TeSSArgs = {
  api: globals.GATEWAY_API_OLS_ENDPOINT,
  ontologyId: "panet",
  iri: "http://purl.org/pan-science/PaNET/PaNET01106",
  entityType: "term",
  useLegacy: false,
  parameter:
    "collectionId=https://w3id.org/ts4nfdi/collection/ea173467-aeda-47d2-bda2-aace2feae246",
  tabNames: {
    synonyms: "Alt-label",
    hierarchy: "Tree",
    crossref: "Cross-refs",
    graphview: "Graph",
    entityinfo: "Details",
    entityrelations: "Relations",
  },
} as const;

export const OntoPortalArgs = {
  api: globals.GATEWAY_API_OLS_ENDPOINT,
  ontologyId: "edam",
  iri: "http://edamontology.org/topic_2229",
  useLegacy: false,
  parameter:
    "collectionId=https://w3id.org/ts4nfdi/collection/4f7df6cc-a6b2-45b7-a15e-7e8a577d70c2",
} as const;
