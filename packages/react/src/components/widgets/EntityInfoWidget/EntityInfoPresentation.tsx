"use client";

import type { EuiBasicTableColumn } from "@elastic/eui";
import {
  EuiBasicTable,
  EuiCard,
  EuiFlexItem,
  EuiLoadingSpinner,
  EuiProvider,
  EuiSpacer,
  EuiText,
} from "@elastic/eui";
import { Fragment, ReactElement, ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import { EntityInfoPresentationProps } from "../../../app";
import {
  asArray,
  asReified,
  capitalize,
  deCamelCase,
  deUnderscore,
  getEntityTypeName,
  getErrorMessageToDisplay,
  isSectionInList,
  randomString,
  toSectionNames,
} from "../../../app/util";
import {
  Class,
  Entity,
  Individual,
  Property,
  Thing,
} from "../../../model/interfaces";
import {
  isClass,
  isIndividual,
  isProperty,
} from "../../../model/ModelTypeCheck";
import Reified from "../../../model/Reified";
import "../../../style/tssStyles.css";
import ClassExpression from "../../helperComponents/ClassExpression";
import EntityLink from "../../helperComponents/EntityLink";
import RenderedReified from "../../helperComponents/RenderedReified";
import Tooltip from "../../helperComponents/Tooltip";
import { MathFormulaWidget } from "../MetadataWidget";

const DEFAULT_HAS_TITLE = true;

/**
 * One section of the widget, e.g. "Synonyms". The id and title are used to
 * find the section in hiddenSections and rightColumnSections.
 */
type InfoSection = {
  id: string;
  title: string;
  /** null if the entity has no data for this section */
  content: ReactNode;
};

type FormulaSymbolRow = {
  symbol: ReactElement;
  meanings: ReactElement[];
  sortValue: string;
};

function isReifiedAssertion(value: any, useLegacy?: boolean): boolean {
  return (
    useLegacy === false &&
    typeof value === "object" &&
    Array.isArray(value.type) &&
    value.type.includes("reification")
  );
}

function EntityInfoPresentation(
  props: EntityInfoPresentationProps,
): React.JSX.Element {
  const {
    entity,
    isLoading,
    error,
    api,
    iri,
    hasTitle = DEFAULT_HAS_TITLE,
    entityType,
    showBadges,
    useLegacy,
    onNavigateToEntity,
    onNavigateToOntology,
    onNavigateToDisambiguate,
    hiddenSections,
    rightColumnSections,
    ...rest
  } = props;

  const onNavigates = {
    onNavigateToEntity,
    onNavigateToOntology,
    onNavigateToDisambiguate,
  };

  function getLabelSection(entity: Entity): ReactElement | null {
    if (!entity.getLabel()) return null;
    return (
      <>
        <EuiFlexItem>
          <b>Label:</b>
          {entity.getLabel()}
        </EuiFlexItem>
        <EuiSpacer />
      </>
    );
  }

  /**
   * Shows the CURIE, which only the v2 API provides. getShortForm() is not used
   * because it falls back to the short form (e.g. "altLabel"), which is no CURIE.
   */
  function getCurieSection(entity: Entity): ReactElement | null {
    const curie = entity.properties["curie"];
    if (!curie) return null;
    return (
      <>
        <EuiFlexItem>
          <b>CURIE:</b>
          {curie}
        </EuiFlexItem>
        <EuiSpacer />
      </>
    );
  }

  /**
   * Renders an info icon which shows the IRI of a property on hover. Renders
   * nothing if there is no IRI: the legacy API only has names as keys (e.g.
   * "Display_Name") and the v2 API adds keys of its own (e.g. "oboSynonymTypeName").
   * @param iris the IRI(s) of the property
   */
  function getIriTooltip(iris: string | string[]): ReactElement {
    const validIris = asArray(iris).filter((iri) => iri.includes("://"));
    if (validIris.length === 0) return <></>;

    return (
      <>
        &nbsp;
        <Tooltip text={validIris.join("\n")} />
        &nbsp;
      </>
    );
  }

  /**
   * Lists the axioms (metadata) of one value, e.g. of a description, in small
   * text like the TIB Terminology Service. Each axiom shows the label of its
   * property, an info icon with the property IRI and its values. A value can
   * itself be a list (e.g. several cross refrences), so the values are
   * flattened. Duplicates are removed, e.g. "SY, SY, SY" becomes "SY".
   * Each value is rendered with RenderedReified, so links in it are clickable.
   * @param thing the entity the axioms exist in, used to look up the labels
   * @param axioms the axioms as { [axiomIri]: values }, e.g.
   * { "http://purl.org/dc/terms/license": ["https://creativecommons.org/licenses/by-sa/4.0/"] }
   */
  function getAxiomList(thing: Thing, axioms: any): ReactElement {
    return (
      <EuiText size="s" style={{ marginBottom: "8px" }}>
        {Object.keys(axioms).map((axiomIri) => {
          const label = thing.getLinkedEntities().getLabelForIri(axiomIri);
          const values = [...new Set(asArray(axioms[axiomIri]).flat())];
          return (
            <div key={axiomIri}>
              <b>{label ? capitalize(label.replaceAll("_", " ")) : axiomIri}</b>
              {getIriTooltip(axiomIri)}:{" "}
              {values.map((value, index) => (
                <span key={index}>
                  {index > 0 && ", "}
                  <RenderedReified
                    parentEntity={thing}
                    reified={asReified(value)}
                    showBadges={showBadges}
                    onNavigates={onNavigates}
                  />
                </span>
              ))}
            </div>
          );
        })}
      </EuiText>
    );
  }

  /**
   * Renders a value (e.g. a synonym) followed by its axioms as a list.
   * @param thing the entity the value exists in
   * @param value the value including its axioms
   */
  function getValueWithAxioms(thing: Thing, value: Reified<any>): ReactElement {
    return (
      <>
        <RenderedReified
          parentEntity={thing}
          reified={value}
          showBadges={showBadges}
          showAxiomsTooltip={false}
          onNavigates={onNavigates}
        />
        {value.hasMetadata() && getAxiomList(thing, value.getMetadata())}
      </>
    );
  }

  function getDescriptionSection(entity: Entity): ReactElement | null {
    if (!entity.getDescription()) return null;
    return (
      <>
        <EuiFlexItem>
          <span>
            <b>Description:</b>
            {getIriTooltip(entity.properties["definitionProperty"])}
          </span>
          <div className="tss-section-scrollable">
            {entity.getDescriptionAsArray().map((description) => (
              <div key={randomString()}>
                {getValueWithAxioms(entity, description)}
              </div>
            ))}
          </div>
        </EuiFlexItem>
        <EuiSpacer />
      </>
    );
  }

  function getSynonymsSection(entity: Entity): ReactElement | null {
    if (entity.getSynonyms().length === 0) return null;
    return (
      <EuiFlexItem>
        <span>
          <b>Synonyms:</b>
          {getIriTooltip(entity.properties["synonymProperty"])}
        </span>
        <div className="tss-section-scrollable">
          {entity.getSynonyms().length > 1 ? (
            <ul>
              {entity.getSynonyms().map((synonym) => {
                return (
                  <li key={randomString()} id={synonym.value}>
                    {getValueWithAxioms(entity, synonym)}
                  </li>
                );
              })}
            </ul>
          ) : (
            getValueWithAxioms(entity, entity.getSynonyms()[0])
          )}
        </div>
        <EuiSpacer size="m" />
      </EuiFlexItem>
    );
  }

  function getHasKeySection(term: Class): ReactElement | null {
    const keys = term.getHasKey();
    if (keys.length === 0) return null;
    return (
      <EuiFlexItem>
        <b>Has Key:</b>
        <div className="tss-section-scrollable">
          {keys.length > 1 ? (
            <ul>
              {keys.map((keys) => {
                return (
                  <li key={randomString()}>
                    <ClassExpression
                      parentEntity={term}
                      linkedEntities={term.getLinkedEntities()}
                      currentResponsePath={keys}
                      showBadges={showBadges}
                      onNavigates={onNavigates}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>
              <ClassExpression
                parentEntity={term}
                linkedEntities={term.getLinkedEntities()}
                currentResponsePath={keys[0]}
                showBadges={showBadges}
                onNavigates={onNavigates}
              />
            </p>
          )}
        </div>
        <EuiSpacer size="m" />
      </EuiFlexItem>
    );
  }

  function getSubsetsSection(term: Class): ReactElement | null {
    if (term.getSubsets().length === 0) return null;
    return (
      <EuiFlexItem>
        <b>In Subsets:</b>
        <div className="tss-section-scrollable">
          {term.getSubsets().length > 1 ? (
            <ul>
              {term.getSubsets().map((subset) => {
                return (
                  <li key={randomString()} id={subset + randomString()}>
                    <EntityLink
                      parentEntity={term}
                      linkedEntities={term.getLinkedEntities()}
                      iri={subset}
                      showBadges={showBadges}
                      onNavigates={onNavigates}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>
              <EntityLink
                parentEntity={term}
                linkedEntities={term.getLinkedEntities()}
                iri={term.getSubsets()[0]}
                showBadges={showBadges}
                onNavigates={onNavigates}
              />
            </p>
          )}
        </div>
        <EuiSpacer size="m" />
      </EuiFlexItem>
    );
  }

  function getPropertyCharacteristicsSection(
    property: Property,
  ): ReactElement | null {
    const characteristics = property
      .getRdfTypes()
      .map((type) => {
        return {
          "http://www.w3.org/2002/07/owl#FunctionalProperty": "Functional",
          "http://www.w3.org/2002/07/owl#InverseFunctionalProperty":
            "Inverse Functional",
          "http://www.w3.org/2002/07/owl#TransitiveProperty": "Transitive",
          "http://www.w3.org/2002/07/owl#SymmetricProperty": "Symmetric",
          "http://www.w3.org/2002/07/owl#AsymmetricProperty": "Asymmetric",
          "http://www.w3.org/2002/07/owl#ReflexiveProperty": "Reflexive",
          "http://www.w3.org/2002/07/owl#IrreflexiveProperty": "Irreflexive",
        }[type];
      })
      .filter((type) => !!type);

    // at most 7 short entries, so no scrolling
    if (characteristics.length === 0) return null;
    return (
      <EuiFlexItem>
        <b>Characteristics:</b>
        {characteristics.length > 1 ? (
          <>
            <ul>
              {characteristics
                .map((characteristic) => {
                  return <li key={randomString()}>{characteristic}</li>;
                })
                .sort()}
            </ul>
            <p></p>
          </>
        ) : (
          <p>{characteristics[0]}</p>
        )}
      </EuiFlexItem>
    );
  }

  function getDomainSection(property: Property): ReactElement | null {
    const domains = property.getDomain();
    if (domains.length === 0) return null;
    return (
      <EuiFlexItem>
        <b>Domain:</b>
        <div className="tss-section-scrollable">
          {domains.length > 1 ? (
            <ul>
              {domains.map((domains) => {
                return (
                  <li key={randomString()}>
                    <ClassExpression
                      parentEntity={property}
                      linkedEntities={property.getLinkedEntities()}
                      currentResponsePath={domains}
                      showBadges={showBadges}
                      onNavigates={onNavigates}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>
              <ClassExpression
                parentEntity={property}
                linkedEntities={property.getLinkedEntities()}
                currentResponsePath={domains[0]}
                showBadges={showBadges}
                onNavigates={onNavigates}
              />
            </p>
          )}
        </div>
        <EuiSpacer size="m" />
      </EuiFlexItem>
    );
  }

  function getRangeSection(property: Property): ReactElement | null {
    const ranges = property.getRange();
    if (ranges.length === 0) return null;
    return (
      <EuiFlexItem>
        <b>Range:</b>
        <div className="tss-section-scrollable">
          {ranges.length > 1 ? (
            <ul>
              {ranges.map((ranges) => {
                return (
                  <li key={randomString()}>
                    <ClassExpression
                      parentEntity={property}
                      linkedEntities={property.getLinkedEntities()}
                      currentResponsePath={ranges}
                      showBadges={showBadges}
                      onNavigates={onNavigates}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>
              <ClassExpression
                parentEntity={property}
                linkedEntities={property.getLinkedEntities()}
                currentResponsePath={ranges[0]}
                showBadges={showBadges}
                onNavigates={onNavigates}
              />
            </p>
          )}
        </div>
        <EuiSpacer size="m" />
      </EuiFlexItem>
    );
  }

  /**
   * The sections of an individual: formulas, formula symbols and property
   * assertions.
   */
  function getIndividualSections(individual: Individual): InfoSection[] {
    const propertyIris = Object.keys(individual.properties);

    const negativeProperties = propertyIris.filter((key) =>
      key.startsWith("negativePropertyAssertion+"),
    );
    const objectProperties = propertyIris.filter(
      (key) =>
        individual.getLinkedEntities().get(key) &&
        individual
          .getLinkedEntities()
          .get(key)
          ?.type.indexOf("objectProperty") !== -1,
    );

    const dataProperties = propertyIris.filter(
      (key) =>
        individual.getLinkedEntities().get(key) &&
        individual
          .getLinkedEntities()
          .get(key)
          ?.type.indexOf("dataProperty") !== -1,
    );

    const propertyAssertions: ReactElement[] = [];
    const formulaAssertions: ReactElement[] = [];
    const formulaIris = new Set<string>();
    const formulaSymbolIris = new Set<string>();
    const formulaSymbolRows: {
      symbol: ReactElement;
      meanings: ReactElement[];
      sortValue: string;
    }[] = [];
    const formulaSymbolColumns: Array<EuiBasicTableColumn<FormulaSymbolRow>> = [
      {
        field: "symbol",
        name: "Symbol",
        width: "120px",
        render: (symbol: ReactElement) => symbol,
      },
      {
        field: "meanings",
        name: "Meaning",
        width: "520px",
        render: (meanings: ReactElement[]) => (
          <>
            {meanings.map((meaning) => (
              <div key={randomString()}>{meaning}</div>
            ))}
          </>
        ),
      },
    ];

    /**
     * Renders the title of the formulas from the labels of their properties,
     * e.g. "Defining formula" or "In defining formula", with the info icon.
     * @param iris the IRIs of the properties the formulas belong to
     */
    function getFormulaTitleText(iris: Set<string>): string {
      return [...iris]
        .map((iri) =>
          capitalize(individual.getLinkedEntities().getLabelForIri(iri) || iri),
        )
        .join(", ");
    }

    function getFormulaTitle(iris: Set<string>): ReactElement {
      return (
        <div>
          <b>{getFormulaTitleText(iris)}:</b>
          {getIriTooltip([...iris])}
        </div>
      );
    }

    function renderFormulaMeaningValue(valueIri: string): ReactElement {
      if (valueIri === individual.getIri()) {
        return (
          <button
            className="clickable"
            onClick={() => {
              if (typeof onNavigates.onNavigateToEntity === "function") {
                onNavigates.onNavigateToEntity(
                  individual.getOntologyId(),
                  individual.getType(),
                  {
                    iri: valueIri,
                    label: individual.getLabel(),
                  },
                );
              }
            }}
          >
            {individual.getLabel()}
          </button>
        );
      }

      return (
        <EntityLink
          parentEntity={individual}
          linkedEntities={individual.getLinkedEntities()}
          iri={valueIri}
          showBadges={showBadges}
          onNavigates={onNavigates}
        />
      );
    }

    for (const iri of objectProperties) {
      const values = asArray(individual.properties[iri]);
      for (const v of values) {
        propertyAssertions.push(
          <>
            <ClassExpression
              parentEntity={individual}
              linkedEntities={individual.getLinkedEntities()}
              currentResponsePath={iri}
              showBadges={showBadges}
              onNavigates={onNavigates}
            />
            {typeof v === "string" && v.includes("http") ? (
              <>
                &nbsp;
                <span style={{ fontSize: "medium", color: "gray" }}>
                  &#9656;
                </span>
                &nbsp;
                <EntityLink
                  parentEntity={individual}
                  linkedEntities={individual.getLinkedEntities()}
                  iri={v}
                  showBadges={showBadges}
                  onNavigates={onNavigates}
                />
              </>
            ) : (
              <>
                &nbsp;
                <Tooltip
                  text={
                    typeof v === "string"
                      ? v
                      : typeof v === "object" && !Array.isArray(v) && v.value
                        ? JSON.stringify(v.value)
                        : JSON.stringify(v)
                  }
                />
              </>
            )}
          </>,
        );
      }
    }

    for (const iri of dataProperties) {
      const values = asArray(individual.properties[iri]);
      for (const v of values) {
        if (
          isReifiedAssertion(v, useLegacy) &&
          typeof v.value === "string" &&
          isMathML(v.value)
        ) {
          const meanings: ReactElement[] = [];

          asArray(v.axioms).forEach((axiom) => {
            Object.keys(axiom).forEach((axiomIri) => {
              meanings.push(
                <span key={randomString()}>
                  <ClassExpression
                    parentEntity={individual}
                    linkedEntities={individual.getLinkedEntities()}
                    currentResponsePath={axiomIri}
                    showBadges={showBadges}
                    onNavigates={onNavigates}
                  />
                  {getIriTooltip(axiomIri)}:{" "}
                  {renderFormulaMeaningValue(axiom[axiomIri])}
                </span>,
              );
            });
          });

          formulaSymbolIris.add(iri);
          formulaSymbolRows.push({
            symbol: (
              <MathFormulaWidget
                iri={iri}
                api={api}
                ontologyId={individual.getOntologyId()}
                mathML={v.value}
              />
            ),
            meanings,
            sortValue: v.value,
          });
          continue;
        }

        if (typeof v === "string" && isMathML(v)) {
          formulaIris.add(iri);
          formulaAssertions.push(
            <MathFormulaWidget
              key={randomString()}
              iri={iri}
              api={api}
              ontologyId={individual.getOntologyId()}
              mathML={v}
            />,
          );
          continue;
        }

        propertyAssertions.push(
          <>
            <ClassExpression
              parentEntity={individual}
              linkedEntities={individual.getLinkedEntities()}
              currentResponsePath={iri}
              showBadges={showBadges}
              onNavigates={onNavigates}
            />
            {
              <>
                &nbsp;
                <span style={{ fontSize: "medium", color: "gray" }}>
                  &#9656;
                </span>
                &nbsp;
                {isReifiedAssertion(v, useLegacy) ? (
                  <>
                    {asArray(v.axioms).map((axiom, axiomIdx) => (
                      <ul key={axiomIdx} style={{ listStyleType: "circle" }}>
                        {Object.keys(axiom).map((axiomIri) => (
                          <li key={randomString()}>
                            <ClassExpression
                              parentEntity={individual}
                              linkedEntities={individual.getLinkedEntities()}
                              currentResponsePath={axiomIri}
                              showBadges={showBadges}
                              onNavigates={onNavigates}
                            />
                            :{" "}
                            <EntityLink
                              parentEntity={individual}
                              linkedEntities={individual.getLinkedEntities()}
                              iri={axiom[axiomIri]}
                              showBadges={showBadges}
                              onNavigates={onNavigates}
                            />
                            {/*https://portal.mardi4nfdi.de/entity/P984 :  https://portal.mardi4nfdi.de/entity/Q6673756*/}
                          </li>
                        ))}
                      </ul>
                    ))}
                  </>
                ) : (
                  <EntityLink
                    parentEntity={individual}
                    linkedEntities={individual.getLinkedEntities()}
                    iri={v}
                    showBadges={showBadges}
                    onNavigates={onNavigates}
                  />
                )}
              </>
            }
          </>,
        );
      }
    }

    for (const key of negativeProperties) {
      const iri = key.slice("negativePropertyAssertion+".length);
      const linkedEntity = individual.getLinkedEntities().get(iri);
      const hasDataProperty = linkedEntity?.type.indexOf("dataProperty") !== -1;
      const hasObjectProperty =
        linkedEntity?.type.indexOf("objectProperty") !== -1;
      const values = asArray(individual.properties[key]);

      for (const v of values) {
        propertyAssertions.push(
          <>
            <i style={{ color: "purple" }}>not</i>{" "}
            <ClassExpression
              parentEntity={individual}
              linkedEntities={individual.getLinkedEntities()}
              currentResponsePath={iri}
              showBadges={showBadges}
              onNavigates={onNavigates}
            />
            {typeof v === "string" && v.includes("http") ? (
              <>
                &nbsp;
                <span style={{ fontSize: "medium", color: "gray" }}>
                  &#9656;
                </span>
                &nbsp;
                <EntityLink
                  parentEntity={individual}
                  linkedEntities={individual.getLinkedEntities()}
                  iri={v}
                  showBadges={showBadges}
                  onNavigates={onNavigates}
                />
              </>
            ) : hasObjectProperty ? (
              <>
                &nbsp;
                <Tooltip
                  text={
                    typeof v === "string"
                      ? v
                      : typeof v === "object" && !Array.isArray(v) && v.value
                        ? JSON.stringify(v.value)
                        : JSON.stringify(v)
                  }
                />
              </>
            ) : hasDataProperty ? (
              <>
                &nbsp;
                <span style={{ fontSize: "medium", color: "gray" }}>
                  &#9656;
                </span>
                &nbsp;
                <EntityLink
                  parentEntity={individual}
                  linkedEntities={individual.getLinkedEntities()}
                  iri={v}
                  showBadges={showBadges}
                  onNavigates={onNavigates}
                />
              </>
            ) : (
              <></>
            )}
          </>,
        );
      }
    }

    // Formulas and the formula symbol table are not scrollable: formulas are
    // rendered images of their own height and the table has its own layout.
    return [
      {
        id: "formulas",
        title: getFormulaTitleText(formulaIris),
        content:
          formulaAssertions.length > 0 ? (
            <EuiFlexItem style={{ marginBottom: "16px" }}>
              {getFormulaTitle(formulaIris)}
              {formulaAssertions}
            </EuiFlexItem>
          ) : null,
      },
      {
        id: "formulaSymbols",
        title: getFormulaTitleText(formulaSymbolIris),
        content:
          formulaSymbolRows.length > 0 ? (
            <EuiFlexItem style={{ marginBottom: "20px", maxWidth: "720px" }}>
              {getFormulaTitle(formulaSymbolIris)}
              <EuiBasicTable<FormulaSymbolRow>
                tableCaption="Formula symbols"
                responsiveBreakpoint={false}
                tableLayout="auto"
                items={[...formulaSymbolRows].sort((a, b) =>
                  a.sortValue.localeCompare(b.sortValue),
                )}
                columns={formulaSymbolColumns}
              />
            </EuiFlexItem>
          ) : null,
      },
      {
        id: "propertyAssertions",
        title: "Property assertions",
        content:
          propertyAssertions.length > 0 ? (
            <EuiFlexItem>
              <b>Property assertions:</b>
              <div className="tss-section-scrollable">
                {propertyAssertions.length > 1 ? (
                  <ul>
                    {propertyAssertions
                      .map((pa) => {
                        return (
                          <li
                            key={randomString()}
                            style={{ marginBottom: "24px" }}
                          >
                            {pa}
                          </li>
                        );
                      })
                      .sort()}
                  </ul>
                ) : (
                  <p>{propertyAssertions[0]}</p>
                )}
              </div>
              <EuiSpacer size="m" />
            </EuiFlexItem>
          ) : null,
      },
    ];
  }

  function getAnnotationSections(thing: Thing): InfoSection[] {
    return thing.getAnnotationPredicates().flatMap((annoKey) => {
      const annos = thing.getAnnotationById(annoKey);
      if (annos.length == 0) return [];

      const title = capitalize(
        deUnderscore(deCamelCase(thing.getAnnotationTitleById(annoKey))),
      );
      const titleElement = (
        <span>
          <b>{title}:</b>
          {getIriTooltip(annoKey)}
        </span>
      );

      // a formula is a rendered image of its own height, so it does not scroll
      if (annos.length && "value" in annos[0] && isMathML(annos[0].value)) {
        return [
          {
            id: annoKey,
            title,
            content: (
              <EuiFlexItem grow={false}>
                {titleElement}
                {renderMathFormulaIfMathMl(annoKey)}
              </EuiFlexItem>
            ),
          },
        ];
      }

      return [
        {
          id: annoKey,
          title,
          content: (
            <EuiFlexItem grow={false}>
              {titleElement}
              <div className="tss-section-scrollable">
                {annos.length > 1 ? (
                  <ul>
                    {annos.map((annotation) => {
                      return (
                        <li key={randomString()} id={annotation.value}>
                          {getValueWithAxioms(thing, annotation)}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  getValueWithAxioms(thing, annos[0])
                )}
              </div>
              <EuiSpacer size="m" />
            </EuiFlexItem>
          ),
        },
      ];
    });
  }

  /**
   * All sections in the order they are shown. The ids of the fixed sections
   * are documented in EntityInfoHiddenSectionsObj (app/types.ts).
   */
  function getSections(entity: Entity): InfoSection[] {
    return [
      { id: "label", title: "Label", content: getLabelSection(entity) },
      { id: "curie", title: "CURIE", content: getCurieSection(entity) },
      {
        id: "description",
        title: "Description",
        content: getDescriptionSection(entity),
      },
      {
        id: "synonyms",
        title: "Synonyms",
        content: getSynonymsSection(entity),
      },
      ...(isClass(entity)
        ? [
            {
              id: "subsets",
              title: "In Subsets",
              content: getSubsetsSection(entity),
            },
            {
              id: "hasKey",
              title: "Has Key",
              content: getHasKeySection(entity),
            },
          ]
        : []),
      ...(isProperty(entity)
        ? [
            {
              id: "characteristics",
              title: "Characteristics",
              content: getPropertyCharacteristicsSection(entity),
            },
            {
              id: "domain",
              title: "Domain",
              content: getDomainSection(entity),
            },
            { id: "range", title: "Range", content: getRangeSection(entity) },
          ]
        : []),
      ...(isIndividual(entity) ? getIndividualSections(entity) : []),
      ...getAnnotationSections(entity),
    ];
  }

  function isMathML(str: string): boolean {
    const doc = new DOMParser().parseFromString(str, "application/xml");

    if (doc.querySelector("parsererror")) return false;

    const root = doc.documentElement;
    return (
      root?.localName === "math" &&
      root.namespaceURI === "http://www.w3.org/1998/Math/MathML"
    );
  }

  function renderMathFormulaIfMathMl(mathProperty: string) {
    return (
      <MathFormulaWidget
        iri={iri}
        api={api}
        ontologyId={entity?.getOntologyId() ?? ""}
        mathProperty={mathProperty}
      />
    );
  }

  function renderSections(sections: InfoSection[]): ReactNode {
    return sections.map((section) => (
      <Fragment key={section.id}>{section.content}</Fragment>
    ));
  }

  /**
   * Shows the sections in one column, or in two columns if rightColumnSections
   * is set. Hidden sections and sections without data are left out.
   */
  function renderContent(entity: Entity): ReactNode {
    const hiddenNames = toSectionNames(hiddenSections);
    const rightNames = toSectionNames(rightColumnSections);

    const sections = getSections(entity).filter(
      (section) =>
        section.content != null &&
        !isSectionInList(hiddenNames, section.id, section.title),
    );
    const rightSections = sections.filter((section) =>
      isSectionInList(rightNames, section.id, section.title),
    );
    const mainSections = sections.filter(
      (section) => !rightSections.includes(section),
    );

    if (rightSections.length === 0) {
      return <EuiText {...rest}>{renderSections(sections)}</EuiText>;
    }

    // On narrow screens the right column wraps below the main column
    // (see .tss-section-columns in tssStyles.css).
    return (
      <div className="tss-section-columns">
        {mainSections.length > 0 && (
          <div className="tss-section-column-main">
            <EuiText {...rest}>{renderSections(mainSections)}</EuiText>
          </div>
        )}
        <div
          className="tss-section-column-right"
          data-testid="entity-info-right-column"
        >
          <EuiText {...rest}>{renderSections(rightSections)}</EuiText>
        </div>
      </div>
    );
  }

  return (
    <EuiCard
      data-testid="entity-info"
      title={
        hasTitle
          ? (entityType
              ? capitalize(getEntityTypeName(entityType))
              : entity
                ? capitalize(entity.getType())
                : "") + " Information"
          : ""
      }
      layout="horizontal"
    >
      {isLoading && <EuiLoadingSpinner size={"s"} />}
      {entity !== undefined && renderContent(entity)}
      {error !== undefined && (
        <EuiText>{getErrorMessageToDisplay(error, "information")}</EuiText>
      )}
    </EuiCard>
  );
}

/**
 * Brings its own EUI and react-query providers, the way the widgets do, so the
 * card also renders inside a plain host application. The react-query provider is
 * needed because a MathML annotation renders a MathFormulaWidget, which fetches.
 */
function WrappedEntityInfoPresentation(
  props: EntityInfoPresentationProps,
): React.JSX.Element {
  const queryClient = new QueryClient();

  return (
    <EuiProvider colorMode="light" globalStyles={false}>
      <QueryClientProvider client={queryClient}>
        <EntityInfoPresentation {...props} />
      </QueryClientProvider>
    </EuiProvider>
  );
}

export { EntityInfoPresentation, WrappedEntityInfoPresentation };
