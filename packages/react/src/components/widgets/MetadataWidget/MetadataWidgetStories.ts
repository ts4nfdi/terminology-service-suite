import { HIERARCHY_WIDGET_DEFAULT_VALUES } from "../../../api/ols/OlsHierarchyApi";
import * as globals from "../../../app/globals";
import {
  apiArgType,
  classNameArgType,
  colorFirstArgType,
  colorSecondArgType,
  copyButtonArgType,
  defaultValueArgType,
  descTextArgType,
  edgeLabelArgType,
  enableComparisonModeArgType,
  entityTypeArgType,
  externalIconArgType,
  graphHierarchyArgType,
  hideLegendArgType,
  hierarchyKeepExpansionStatesArgType,
  hierarchyPreferredRootsArgType,
  hierarchyShowSiblingsOnInitArgType,
  hierarchyWrapArgType,
  iriArgType,
  iriTextArgType,
  onNavigateToDisambiguateArgType,
  onNavigateToEntityArgType,
  onNavigateToOntologyArgType,
  onNodeClickArgType,
  ontologyIdArgType,
  parameterArgType,
  rootWalkArgType,
  showComparisonTitleInHeaderArgType,
  showHeaderArgType,
  stopFullWidthArgType,
  tabNamesArgType,
  targetIriArgType,
  termLinkArgType,
  titleTextArgType,
  urlPrefixArgType,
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

/**
 * The argTypes of the React MetadataWidget stories, sorted into groups
 * (categories) in the controls table.
 */
export const MetadataWidgetGroupedArgTypes = {
  ...MetadataWidgetStoryArgTypes,
  // API & Entity group
  api: { ...apiArgType.api, table: { category: "API & Entity" } },
  iri: { ...iriArgType.iri, table: { category: "API & Entity" } },
  entityType: {
    ...entityTypeArgType.entityType,
    table: { category: "API & Entity" },
  },
  ontologyId: {
    ...ontologyIdArgType.ontologyId,
    table: { category: "API & Entity" },
  },
  // Navigation
  onNavigateToEntity: {
    ...onNavigateToEntityArgType.onNavigateToEntity,
    table: { category: "Navigation" },
  },
  onNavigateToOntology: {
    ...onNavigateToOntologyArgType.onNavigateToOntology,
    table: { category: "Navigation" },
  },
  onNavigateToDisambiguate: {
    ...onNavigateToDisambiguateArgType.onNavigateToDisambiguate,
    table: { category: "Navigation" },
  },
  // Hierarchy settings
  hierarchyPreferredRoots: {
    ...hierarchyPreferredRootsArgType.hierarchyPreferredRoots,
    table: { category: "Hierarchy" },
  },
  hierarchyKeepExpansionStates: {
    ...hierarchyKeepExpansionStatesArgType.hierarchyKeepExpansionStates,
    table: { category: "Hierarchy" },
  },
  hierarchyShowSiblingsOnInit: {
    ...hierarchyShowSiblingsOnInitArgType.hierarchyShowSiblingsOnInit,
    table: { category: "Hierarchy" },
  },
  hierarchyWrap: {
    ...hierarchyWrapArgType.hierarchyWrap,
    table: { category: "Hierarchy" },
  },
  showHeader: {
    ...showHeaderArgType.showHeader,
    table: { category: "Hierarchy" },
  },
  showComparisonTitleInHeader: {
    ...showComparisonTitleInHeaderArgType.showComparisonTitleInHeader,
    table: { category: "Hierarchy" },
  },
  // Graph settings
  graphHierarchy: {
    ...graphHierarchyArgType.graphHierarchy,
    table: { category: "Graph" },
  },
  rootWalk: {
    ...rootWalkArgType.graphTargetIri,
    table: { category: "Graph" },
  },
  edgeLabel: {
    ...edgeLabelArgType.graphTargetIri,
    table: { category: "Graph" },
  },
  onNodeClick: {
    ...onNodeClickArgType.graphTargetIri,
    table: { category: "Graph" },
  },
  stopFullWidth: {
    ...stopFullWidthArgType.stopFullWidth,
    table: { category: "Graph" },
  },
  hideLegend: {
    ...hideLegendArgType.hideLegend,
    table: { category: "Graph" },
  },
  // Tabs visibility
  altNamesTab: { table: { category: "Tabs" } },
  hierarchyTab: { table: { category: "Tabs" } },
  crossRefTab: { table: { category: "Tabs" } },
  terminologyInfoTab: { table: { category: "Tabs" } },
  graphViewTab: { table: { category: "Tabs" } },
  termDepictionTab: { table: { category: "Tabs" } },
  entityInfoTab: { table: { category: "Tabs" } },
  entityRelationTab: { table: { category: "Tabs" } },
  tabNames: {
    ...tabNamesArgType.tabNames,
    table: { ...tabNamesArgType.tabNames.table, category: "Tabs" },
  },
  // Other
  useLegacy: { ...useLegacyArgType.useLegacy, table: { category: "Other" } },
  parameter: { ...parameterArgType.parameter, table: { category: "Other" } },
  className: { ...classNameArgType.className, table: { category: "Other" } },
  initialSelectedTab: { table: { category: "Other" } },
  enableComparisonMode: {
    ...enableComparisonModeArgType.showComparisonInputField,
    table: { category: "Other" },
  },
  targetIri: {
    ...targetIriArgType.targetIri,
    table: { category: "Other" },
  },
  // Breadcrumb
  colorFirst: { ...colorFirstArgType, table: { category: "Breadcrumb" } },
  colorSecond: { ...colorSecondArgType, table: { category: "Breadcrumb" } },
  // Title and Description
  descText: {
    ...descTextArgType,
    table: { category: "Title and Description" },
  },
  titleText: {
    ...titleTextArgType,
    table: { category: "Title and Description" },
  },
  defaultValue: {
    ...defaultValueArgType,
    table: { category: "Title and Description" },
  },
  iriText: {
    ...iriTextArgType.iriText,
    table: { category: "Title and Description" },
  },
  externalIcon: {
    ...externalIconArgType,
    table: { category: "Title and Description" },
  },
  urlPrefix: {
    ...urlPrefixArgType,
    table: { category: "Title and Description" },
  },
  copyButton: {
    ...copyButtonArgType,
    table: { category: "Title and Description" },
  },
  termLink: {
    ...termLinkArgType,
    table: { category: "Title and Description" },
  },
};
