import {
  EuiFlexGroup,
  EuiFlexItem,
  EuiProvider,
  EuiSpacer,
  EuiSwitch,
  EuiTabbedContent,
} from "@elastic/eui";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import { TabId, TabNameContext, TabPresentationProps } from "../../../../app";
import { Entity } from "../../../../model/interfaces";
import {
  isEntity,
  isIndividual,
  isProperty,
} from "../../../../model/ModelTypeCheck";
import Reified from "../../../../model/Reified";
import "../../../../style/ts4nfdiStyles/ts4nfdiTabStyle.css";
import { EntityInfoWidget } from "../../EntityInfoWidget";
import { EntityRelationsWidget } from "../../EntityRelationsWidget";
import { GraphViewWidget } from "../../GraphViewWidget";
import { OntologyInfoWidget } from "../../OntologyInfoWidget";
import { TermDepictionWidget } from "../../TermDepictionWidget";
import { AlternativeNameTabPresentation } from "./AlternativeNameTabWidget";
import { CrossRefTabPresentation } from "./CrossRefWidget";
import { HierarchyWidget } from "./HierarchyWidget";
import { ComparisonInput } from "./HierarchyWidget/ComparisonInput";

function TabPresentation(props: TabPresentationProps): React.JSX.Element {
  function render(data: Entity) {
    const finalClassName = props.className || "ts4nfdi-tab-style";
    const tabs = [];

    const tabNameContext: TabNameContext = {
      ontologyId: props.ontologyId,
      iri: props.iri,
      entityType: props.entityType,
    };
    const defaultTabNames: Record<TabId, string> = {
      synonyms: "Alternative Names",
      hierarchy: "Hierarchy",
      crossref: "Cross References",
      ontology: `About ${props.ontologyId?.toUpperCase()}`,
      graphview: "Graph View",
      depiction: "Depiction",
      entityinfo: "Entity Info",
      entityrelations: "Entity Relations",
    };
    const tabName = (id: TabId): string => {
      const custom = props.tabNames?.[id];
      if (typeof custom === "function") return custom(tabNameContext);
      return custom ?? defaultTabNames[id];
    };

    /**
     * The default behavior is to show the tabs. Therefore, undefined gets treated as truthy.
     */
    if (props.altNamesTab === undefined || props.altNamesTab) {
      tabs.push({
        content: (
          <AlternativeNameTabPresentation
            synonyms={
              data ? data.getSynonyms().map((synonym) => synonym.value) : []
            }
            isLoading={props.isLoading}
            error={props.error}
            className={`${finalClassName}-altNameTab`}
          />
        ),
        id: "synonyms",
        name: tabName("synonyms"),
      });
    }

    const [hasComparisonMode, setHasComparisonMode] = useState(false);

    const onChange = (e: any): void => {
      setHasComparisonMode(e.target.checked);
    };

    if (props.hierarchyTab === undefined || props.hierarchyTab) {
      tabs.push({
        content: (
          <>
            <EuiFlexGroup direction="column" gutterSize={"xs"}>
              <EuiFlexItem>
                <EuiFlexGroup justifyContent="flexEnd" responsive={false}>
                  <EuiFlexItem grow={false}>
                    {props.enableComparisonMode && (
                      <>
                        <EuiSpacer size="s" />
                        <EuiSwitch
                          label="Comparison mode"
                          checked={hasComparisonMode}
                          onChange={(e) => onChange(e)}
                        />
                        <EuiSpacer size="s" />
                      </>
                    )}
                  </EuiFlexItem>
                </EuiFlexGroup>
              </EuiFlexItem>
              <EuiFlexItem>
                {props.enableComparisonMode && hasComparisonMode && (
                  <ComparisonInput
                    entityLabel={data.getLabel?.()}
                    initialTargetIri={props.targetIri}
                    onTargetIriChange={props.onTargetIriChange!}
                  />
                )}
              </EuiFlexItem>
              {/* TODO: Is overflow: "auto" wanted? */}
              <EuiFlexItem>
                <div style={{ overflow: "auto", width: "100%" }}>
                  <HierarchyWidget
                    apiUrl={props.providerApiUrl || props.api}
                    backendType={props.providerBackendType}
                    apiKey={props.apiKey}
                    iri={props.iri}
                    ontologyId={
                      props.ontologyId ||
                      (data && data.getOntologyId() !== undefined
                        ? data.getOntologyId()
                        : "")
                    }
                    entityType={props.entityType}
                    useLegacy={props.useLegacy}
                    onNavigateToEntity={props.onNavigateToEntity}
                    onNavigateToOntology={props.onNavigateToOntology}
                    preferredRoots={props.hierarchyPreferredRoots}
                    showSiblingsOnInit={props.hierarchyShowSiblingsOnInit}
                    keepExpansionStates={props.hierarchyKeepExpansionStates}
                    className={`${finalClassName}-hierarchy`}
                    hierarchyWrap={props.hierarchyWrap}
                    targetIri={props.targetIri}
                    showHeader={props.showHeader}
                    showComparisonTitleInHeader={
                      props.showComparisonTitleInHeader
                    }
                  />
                </div>
              </EuiFlexItem>
            </EuiFlexGroup>
          </>
        ),
        id: "hierarchy",
        name: tabName("hierarchy"),
      });
    }

    if (props.crossRefTab === undefined || props.crossRefTab) {
      tabs.push({
        content: (
          <CrossRefTabPresentation
            crossrefs={
              data
                ? Reified.fromJson(data.getCrossReferences()).map((value) => {
                    return value.value;
                  })
                : []
            }
            isLoading={props.isLoading}
            error={props.error}
            className={`${finalClassName}-crossRef`}
          />
        ),
        id: "crossref",
        name: tabName("crossref"),
      });
    }

    if (props.terminologyInfoTab === undefined || props.terminologyInfoTab) {
      tabs.push({
        content: (
          <OntologyInfoWidget
            ontologyId={props.ontologyId || data.getOntologyId()}
            api={props.api}
            parameter={""}
            useLegacy={props.useLegacy}
            showBadges={true}
            hasTitle={false}
          />
        ),
        id: "ontology",
        name: tabName("ontology"),
      });
    }

    if (props.graphViewTab === undefined || props.graphViewTab) {
      tabs.push({
        content: (
          <EuiFlexGroup direction="column" gutterSize={"xs"}>
            <EuiFlexItem>
              <EuiFlexGroup justifyContent="flexEnd" responsive={false}>
                <EuiFlexItem grow={false}>
                  {props.enableComparisonMode && (
                    <>
                      <EuiSpacer size="s" />
                      <EuiSwitch
                        label="Comparison mode"
                        checked={hasComparisonMode}
                        onChange={(e) => onChange(e)}
                      />
                      <EuiSpacer size="s" />
                    </>
                  )}
                </EuiFlexItem>
              </EuiFlexGroup>
            </EuiFlexItem>
            <EuiFlexItem>
              {props.enableComparisonMode && hasComparisonMode && (
                <ComparisonInput
                  entityLabel={data.getLabel?.()}
                  initialTargetIri={props.targetIri}
                  onTargetIriChange={props.onTargetIriChange!}
                />
              )}
            </EuiFlexItem>
            {/* TODO: Is overflow: "auto" wanted? */}
            <EuiFlexItem>
              <GraphViewWidget
                api={props.providerApiUrl || props.api}
                backendType={
                  props.providerBackendType === "ontoportal"
                    ? "ontoportal"
                    : "ols"
                }
                apiKey={props.apiKey}
                ontologyId={props.ontologyId || data.getOntologyId()}
                iri={props.iri}
                rootWalk={props.rootWalk}
                targetIri={props.targetIri}
                hierarchy={props.graphHierarchy}
                edgeLabel={props.edgeLabel}
                onNodeClick={props.onNodeClick}
                stopFullWidth={props.stopFullWidth}
                hideLegend={props.hideLegend}
              />
            </EuiFlexItem>
          </EuiFlexGroup>
        ),
        id: "graphview",
        name: tabName("graphview"),
      });
    }

    if (props.termDepictionTab === undefined || props.termDepictionTab) {
      tabs.push({
        content: (
          <TermDepictionWidget
            api={props.api}
            ontologyId={props.ontologyId || data.getOntologyId()}
            iri={props.iri}
            useLegacy={props.useLegacy}
          />
        ),
        id: "depiction",
        name: tabName("depiction"),
      });
    }

    if (props.entityInfoTab === undefined || props.entityInfoTab) {
      tabs.push({
        content: (
          <EntityInfoWidget
            api={props.api}
            iri={props.iri}
            useLegacy={props.useLegacy}
            ontologyId={props.ontologyId || data.getOntologyId()}
            entityType={props.entityType}
            hasTitle={false}
            showBadges={true}
            parameter={props.parameter}
            onNavigateToEntity={props.onNavigateToEntity}
            onNavigateToOntology={props.onNavigateToOntology}
            onNavigateToDisambiguate={props.onNavigateToDisambiguate}
          />
        ),
        id: "entityinfo",
        name: tabName("entityinfo"),
      });
    }

    if (props.entityRelationTab === undefined || props.entityRelationTab) {
      tabs.push({
        content: (
          <EntityRelationsWidget
            api={props.api}
            iri={props.iri}
            ontologyId={props.ontologyId || data.getOntologyId()}
            entityType={props.entityType}
            hasTitle={false}
            showBadges={true}
            parameter={props.parameter}
            onNavigateToEntity={props.onNavigateToEntity}
            onNavigateToDisambiguate={props.onNavigateToDisambiguate}
            onNavigateToOntology={props.onNavigateToOntology}
          />
        ),
        id: "entityrelations",
        name: tabName("entityrelations"),
      });
    }

    if (tabs.length === 0) {
      /**
       * EuiTabbedContent component raises exception if no tab is provided.
       */
      return "";
    }

    const initialSelectedTab =
      (props.initialSelectedTab &&
        tabs.find((t) => t.id === props.initialSelectedTab)) ||
      tabs[0];

    return (
      <div
        className={finalClassName}
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          width: "100%",
        }}
      >
        <EuiTabbedContent
          size="s"
          tabs={tabs}
          initialSelectedTab={initialSelectedTab}
        />
      </div>
    );
  }

  return (
    <>
      {isEntity(props.data) ||
      isProperty(props.data) ||
      isIndividual(props.data)
        ? render(props.data)
        : null}
    </>
  );
}

function WrappedTabPresentation(
  props: TabPresentationProps,
): React.JSX.Element {
  const queryClient = new QueryClient();

  return (
    <EuiProvider colorMode="light" globalStyles={false}>
      <QueryClientProvider client={queryClient}>
        <TabPresentation {...props} />
      </QueryClientProvider>
    </EuiProvider>
  );
}

export { TabPresentation, WrappedTabPresentation };
