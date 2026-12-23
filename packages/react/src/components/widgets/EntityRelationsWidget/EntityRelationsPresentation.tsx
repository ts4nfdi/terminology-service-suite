"use client";

import {
  EuiCard,
  EuiFlexItem,
  EuiLoadingSpinner,
  EuiProvider,
  EuiSpacer,
  EuiText,
} from "@elastic/eui";
import { ReactElement, ReactNode } from "react";
import { EntityRelationsPresentationProps, OnNavigates } from "../../../app";
import { DEFAULT_SHOW_BADGES } from "../../../app/globals";
import {
  asArray,
  asReified,
  capitalize,
  getEntityTypeName,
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

const DEFAULT_HAS_TITLE = true;

/**
 * One section of the widget, e.g. "Equivalent to". The id and title are used to
 * find the section in hiddenSections and rightColumnSections.
 */
type RelationSection = {
  id: string;
  title: string;
  /** the section's value, shown below the title */
  content: ReactNode;
};

/**
 * Builds and returns an array of section list elements specified at `currentResponsePath`
 * @param parentEntity
 * @param array
 * @param showBadges
 * @param onNavigates functions defining the action when clicking clickable items
 * @param onNavigates.onNavigateToEntity function defining the action when clicking on an entities name
 * @param onNavigates.onNavigateToOntology function defining the action when clicking on an ontology badge
 * @param onNavigates.onNavigateToDisambiguate function defining the action when clicking on a disambiguation badge
 */
export function getSectionListJSX(
  parentEntity: Thing,
  array: any[],
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): ReactElement {
  return (
    <>
      {array.length === 1 ? (
        <p>
          <RenderedReified
            parentEntity={parentEntity}
            reified={asReified(array[0])}
            showBadges={showBadges}
            onNavigates={onNavigates}
          />
        </p>
      ) : (
        <ul>
          {array.map((item: any) => {
            return (
              <li key={randomString()}>
                <RenderedReified
                  parentEntity={parentEntity}
                  reified={asReified(item)}
                  showBadges={showBadges}
                  onNavigates={onNavigates}
                />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

/**
 * Builds and returns the type section.
 * @param individual
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getIndividualTypesSectionJSX(
  individual: Individual,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const types = individual
    .getRdfTypes()
    .filter(
      (elem: string) =>
        elem !== "http://www.w3.org/2002/07/owl#NamedIndividual" &&
        !elem.startsWith("http://www.w3.org/2000/01/rdf-schema#"),
    );

  if (individual.getRdfTypes().length > 0) {
    return {
      id: "type",
      title: "Type",
      content: getSectionListJSX(individual, types, showBadges, onNavigates),
    };
  }
}

/**
 * Builds and returns the same as section.
 * @param individual
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getIndividualSameAsSectionJSX(
  individual: Individual,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const sameAs = individual.getSameAs();

  if (sameAs.length > 0) {
    return {
      id: "sameAs",
      title: "Same As",
      content: getSectionListJSX(individual, sameAs, showBadges, onNavigates),
    };
  }
}

/**
 * Builds and returns the different from section.
 * @param individual
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getIndividualDifferentFromSectionJSX(
  individual: Individual,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const differentFrom = individual.getDifferentFrom();

  if (differentFrom.length > 0) {
    return {
      id: "differentFrom",
      title: "Different from",
      content: getSectionListJSX(
        individual,
        differentFrom,
        showBadges,
        onNavigates,
      ),
    };
  }
}

/**
 * Builds and returns the disjoint with section.
 * @param entity
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getDisjointWithSectionJSX(
  entity: Property | Class,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const disjointWith = entity.getDisjointWith();

  if (disjointWith.length > 0) {
    return {
      id: "disjointWith",
      title: "Disjoint with",
      content: getSectionListJSX(entity, disjointWith, showBadges, onNavigates),
    };
  }
}

/**
 * Builds and returns the inverse of section.
 * @param property
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getPropertyInverseOfSectionJSX(
  property: Property,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const inverseOfs = property.getInverseOf();

  if (inverseOfs.length > 0) {
    return {
      id: "inverseOf",
      title: "Inverse of",
      content: getSectionListJSX(property, inverseOfs, showBadges, onNavigates),
    };
  }
}

/**
 * Builds and returns one property chain JSX element. Is used for {@link getPropertyChainSectionJSX}.
 * @param propertyChain the property chain
 * @param property
 * @param showBadges
 * @param onNavigates
 * @returns {ReactElement[]} the chains JSX element
 */
function getPropertyChainJSX(
  propertyChain: any[],
  property: Property,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): ReactElement[] {
  return asArray(propertyChain)
    .slice()
    .reverse()
    .map((propertyExpr, i) => {
      // using .slice() here is important because a mutation of propertyChain would trigger a useQuery()
      return (
        <span key={propertyExpr}>
          <ClassExpression
            parentEntity={property}
            linkedEntities={property.getLinkedEntities()}
            currentResponsePath={propertyExpr}
            showBadges={showBadges}
            onNavigates={onNavigates}
          />
          <>
            {i < asArray(propertyChain).length - 1 && (
              <span style={{ fontSize: "medium", color: "gray" }}>
                &nbsp;&#9666;&nbsp;
              </span>
            )}
          </>
        </span>
      );
    });
}

/**
 * Builds and returns the property chains section.
 * @param property
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getPropertyChainSectionJSX(
  property: Property,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const propertyChains = property
    .getPropertyChains()
    .map((reified: Reified<any>) => reified.value);

  const hasMultipleChains =
    propertyChains.filter((elem: any) => Array.isArray(elem)).length > 0;

  if (propertyChains.length > 0) {
    return {
      id: "propertyChain",
      title: !hasMultipleChains ? "Property chain" : "Property chains",
      content: !hasMultipleChains ? (
        <p>
          {getPropertyChainJSX(
            propertyChains,
            property,
            showBadges,
            onNavigates,
          )}
        </p>
      ) : (
        <ul>
          {propertyChains.map((item: any) => {
            return (
              <li key={randomString()}>
                {getPropertyChainJSX(item, property, showBadges, onNavigates)}
              </li>
            );
          })}
        </ul>
      ),
    };
  }
}

/**
 * Builds and returns the equivalent to section.
 * @param entity
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getEntityEquivalentToSectionJSX(
  entity: Property | Class,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const equivalents = entity.getEquivalents();

  if (equivalents.length > 0) {
    return {
      id: "equivalentTo",
      title: "Equivalent to",
      content: getSectionListJSX(
        entity,
        equivalents.map((item) => item.value),
        showBadges,
        onNavigates,
      ),
    };
  }
}

/**
 * Builds and returns the subentity of section.
 * @param entity
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getSubEntityOfSectionJSX(
  entity: Property | Class,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const superEntities = entity.getSuperEntities();

  if (superEntities.length > 0) {
    return {
      id: "subEntityOf",
      title: `Sub${entity.getType()} of`,
      content: getSectionListJSX(
        entity,
        superEntities,
        showBadges,
        onNavigates,
      ),
    };
  }
}

/**
 * Builds and returns the related from section.
 * @param entity
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getEntityRelatedFromSectionJSX(
  entity: Property | Class,
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  const relatedFroms = entity.getRelatedFrom();
  const predicates: string[] = Array.from(
    new Set(
      relatedFroms.map((elem: any) => {
        return elem.value["property"];
      }),
    ),
  );

  if (relatedFroms.length > 0) {
    return {
      id: "relatedFrom",
      title: "Related from",
      content: predicates.map((p, i) => {
        const label = entity.getLinkedEntities().getLabelForIri(p);
        return (
          <div key={p.toString() + randomString()}>
            <div>
              <a style={{ color: "black" }} href={p}>
                <i>{label || p}</i>
              </a>
            </div>
            <ul style={{ marginBottom: 0 }}>
              {relatedFroms
                .filter((elem: any) => {
                  return elem.value["property"] === p;
                })
                .map((elem) => {
                  return (
                    <li key={randomString()}>
                      <ClassExpression
                        parentEntity={entity}
                        linkedEntities={entity.getLinkedEntities()}
                        currentResponsePath={elem.value["value"]}
                        showBadges={showBadges}
                        onNavigates={onNavigates}
                      />
                    </li>
                  );
                })}
            </ul>
            {/* empty space between the groups of two properties */}
            {i < predicates.length - 1 && <EuiSpacer size="m" />}
          </div>
        );
      }),
    };
  }
}

/**
 * Builds and returns the class instances section.
 * @param term
 * @param instances an array of the classes' instances
 * @param showBadges
 * @param onNavigates
 * @returns {RelationSection | undefined} the section or undefined if section would be empty
 */
function getClassInstancesSectionJSX(
  term: Class,
  instances: Thing[],
  showBadges: boolean = DEFAULT_SHOW_BADGES,
  onNavigates: OnNavigates,
): RelationSection | undefined {
  if (instances.length > 0) {
    return {
      id: "instances",
      title: "Instances",
      content: (
        <ul>
          {instances.map((instance) => {
            return (
              <li key={randomString()}>
                <EntityLink
                  parentEntity={term}
                  linkedEntities={term.getLinkedEntities()}
                  iri={instance.getIri()}
                  showBadges={showBadges}
                  onNavigates={onNavigates}
                />
              </li>
            );
          })}
        </ul>
      ),
    };
  }
}

/**
 * Builds the JSX element of one section: its title and its value. A long value
 * scrolls (see .tss-section-scrollable in tssStyles.css).
 * @param section
 */
function getSectionJSX(section: RelationSection): ReactElement {
  return (
    <EuiFlexItem key={section.id}>
      <b>{section.title}</b>
      <div className="tss-section-scrollable">{section.content}</div>
      <EuiSpacer size="m" />
    </EuiFlexItem>
  );
}

function EntityRelationsPresentation(
  props: EntityRelationsPresentationProps,
): React.JSX.Element {
  const {
    entity,
    instances,
    isLoading,
    isError,
    hasTitle = DEFAULT_HAS_TITLE,
    entityType,
    showBadges,
    hiddenSections,
    rightColumnSections,
    onNavigateToEntity,
    onNavigateToOntology,
    onNavigateToDisambiguate,
    ...rest
  } = props;

  const onNavigates = {
    onNavigateToEntity,
    onNavigateToOntology,
    onNavigateToDisambiguate,
  };

  function getSections(
    entity: Entity,
    instances: Individual[],
  ): (RelationSection | undefined)[] {
    const sectionList: (RelationSection | undefined)[] = [];

    if (isIndividual(entity)) {
      sectionList.push(
        getIndividualTypesSectionJSX(entity, showBadges, onNavigates),
        getIndividualSameAsSectionJSX(entity, showBadges, onNavigates),
        getIndividualDifferentFromSectionJSX(entity, showBadges, onNavigates),
      );
    }

    if (isProperty(entity) || isClass(entity)) {
      sectionList.push(
        getDisjointWithSectionJSX(entity, showBadges, onNavigates),
      );
    }

    if (isProperty(entity)) {
      sectionList.push(
        getPropertyInverseOfSectionJSX(entity, showBadges, onNavigates),
        getPropertyChainSectionJSX(entity, showBadges, onNavigates),
      );
    }

    if (isProperty(entity) || isClass(entity)) {
      sectionList.push(
        getEntityEquivalentToSectionJSX(entity, showBadges, onNavigates),
        getSubEntityOfSectionJSX(entity, showBadges, onNavigates),
        getEntityRelatedFromSectionJSX(entity, showBadges, onNavigates),
      );
    }

    if (isClass(entity)) {
      sectionList.push(
        getClassInstancesSectionJSX(entity, instances, showBadges, onNavigates),
      );
    }

    return sectionList;
  }

  /**
   * Shows the sections in one column, or in two columns if rightColumnSections
   * is set. Hidden sections and empty (= undefined) sections are left out.
   */
  function renderSections(
    entity: Entity,
    instances: Individual[],
  ): ReactElement {
    const hiddenNames = toSectionNames(hiddenSections);
    const rightNames = toSectionNames(rightColumnSections);

    const sections = getSections(entity, instances).filter(
      (section): section is RelationSection =>
        section !== undefined &&
        !isSectionInList(hiddenNames, section.id, section.title),
    );
    const rightSections = sections.filter((section) =>
      isSectionInList(rightNames, section.id, section.title),
    );
    const mainSections = sections.filter(
      (section) => !rightSections.includes(section),
    );

    if (sections.length === 0) {
      return <EuiText {...rest}>No relations available.</EuiText>;
    }

    if (rightSections.length === 0) {
      return <EuiText {...rest}>{sections.map(getSectionJSX)}</EuiText>;
    }

    // On narrow screens the right column wraps below the main column
    // (see .tss-section-columns in tssStyles.css).
    return (
      <div className="tss-section-columns">
        {mainSections.length > 0 && (
          <div className="tss-section-column-main">
            <EuiText {...rest}>{mainSections.map(getSectionJSX)}</EuiText>
          </div>
        )}
        <div
          className="tss-section-column-right"
          data-testid="entity-relations-right-column"
        >
          <EuiText {...rest}>{rightSections.map(getSectionJSX)}</EuiText>
        </div>
      </div>
    );
  }

  return (
    <EuiCard
      data-testid="entity-relations"
      title={
        hasTitle
          ? (entityType
              ? capitalize(getEntityTypeName(entityType))
              : entity
                ? capitalize(entity.getType())
                : "") + " Relations"
          : ""
      }
      layout="horizontal"
    >
      {isLoading && <EuiLoadingSpinner size={"s"} />}
      {isError && <EuiText>Requested resource not available</EuiText>}
      {entity !== undefined &&
        instances !== undefined &&
        renderSections(entity, instances)}
    </EuiCard>
  );
}

/**
 * Brings its own EUI provider, the way the widgets do, so the card also renders
 * inside a plain host application. It performs no request of its own.
 */
function WrappedEntityRelationsPresentation(
  props: EntityRelationsPresentationProps,
): React.JSX.Element {
  return (
    <EuiProvider colorMode="light" globalStyles={false}>
      <EntityRelationsPresentation {...props} />
    </EuiProvider>
  );
}

export { EntityRelationsPresentation, WrappedEntityRelationsPresentation };
