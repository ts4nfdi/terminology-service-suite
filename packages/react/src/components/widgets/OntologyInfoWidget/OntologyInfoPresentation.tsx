"use client";

import {
  EuiCard,
  EuiFlexItem,
  EuiLoadingSpinner,
  EuiProvider,
  EuiSpacer,
  EuiText,
} from "@elastic/eui";
import { Fragment, ReactElement, ReactNode } from "react";
import { OntologyInfoPresentationProps } from "../../../app";
import {
  capitalize,
  deCamelCase,
  deUnderscore,
  getErrorMessageToDisplay,
  randomString,
} from "../../../app/util";
import { Ontology, Thing } from "../../../model/interfaces";
import "../../../style/ts4nfdiStyles/ts4nfdiOntologyInfoStyle.css";
import "../../../style/tssStyles.css";
import EntityLink from "../../helperComponents/EntityLink";
import RenderedReified from "../../helperComponents/RenderedReified";

const DEFAULT_HAS_TITLE = true;

/**
 * Normalizes a section name so that users can refer to a section loosely:
 * case, spaces, punctuation and the trailing colon are ignored, e.g.
 * "Contributor:", "contributor" and "CONTRIBUTOR" all become "contributor",
 * and "Ontology IRI" and "ontologyIri" both become "ontologyiri".
 */
function normalizeSectionName(name: string): string {
  return name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/**
 * The names a section can be referred to by in `hiddenSections` and
 * `rightColumnSections`: its id
 * (for annotations the full annotation IRI and its last path segment, e.g.
 * "contributor" for http://purl.org/dc/elements/1.1/contributor) and the
 * title shown in the widget.
 */
function getSectionNames(id: string, title: string): string[] {
  const localName = id.split(/[/#]/).pop() ?? id;
  return [id, localName, title].map(normalizeSectionName);
}

/**
 * Section names can be given as a list or as one comma-separated string
 * (e.g. "Contributor, Creator"). The values come from users (e.g. the JS
 * package or Storybook controls, without type checks), so invalid input must
 * not break the widget: entries that are not strings are ignored.
 */
function toSectionNameSet(names?: string[] | string): Set<string> {
  const list: unknown[] = Array.isArray(names)
    ? names
    : typeof names === "string"
      ? names.split(",")
      : [];
  return new Set(
    list
      .filter((name): name is string => typeof name === "string")
      .map(normalizeSectionName)
      .filter(Boolean),
  );
}

function sectionMatches(
  names: Set<string>,
  section: { id: string; title: string },
): boolean {
  if (names.size === 0) return false;
  return getSectionNames(section.id, section.title).some((name) =>
    names.has(name),
  );
}

type OntologyInfoSection = {
  id: string;
  title: string;
  content: ReactNode;
};

function OntologyInfoPresentation(
  props: OntologyInfoPresentationProps,
): React.JSX.Element {
  const {
    ontology,
    isLoading,
    error,
    hasTitle = DEFAULT_HAS_TITLE,
    showBadges,
    width,
    className,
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

  const hiddenSectionNames = toSectionNameSet(hiddenSections);
  const rightColumnSectionNames = toSectionNameSet(rightColumnSections);

  const finalClassName = className || "ts4nfdi-ontologyy-info-style";

  function getOntologyIriSection(
    ontology: Ontology,
  ): React.ReactElement | null {
    const iri = ontology.getIri() || ontology.getOntologyPurl();

    if (!iri || iri.startsWith("file:")) {
      return null;
    }

    return (
      <EuiFlexItem>
        <b>Ontology IRI:</b>
        <p>
          <a id={"ontologyIri"} className="clickable" href={iri}>
            {iri}
          </a>
        </p>
      </EuiFlexItem>
    );
  }

  function getVersionIriSection(ontology: Ontology): ReactElement | null {
    if (!ontology.getVersionIri()) return null;
    return (
      <EuiFlexItem>
        <b>Version IRI:</b>
        <p>
          <a
            id={"versionIri"}
            className="clickable"
            href={ontology.getVersionIri()}
          >
            {ontology.getVersionIri()}
          </a>
        </p>
      </EuiFlexItem>
    );
  }

  function getLastLoadSection(ontology: Ontology): ReactElement | null {
    if (!ontology.getSourceFileTimestamp()) return null;
    return (
      <EuiFlexItem>
        <b>Last loaded:</b>
        <p>{new Date(ontology.getSourceFileTimestamp()).toString()}</p>
      </EuiFlexItem>
    );
  }

  function getOntologyIdSection(ontology: Ontology): ReactElement | null {
    if (!ontology.getOntologyId()) return null;
    return (
      <EuiFlexItem>
        <b>Ontology ID:</b>
        <p>{ontology.getOntologyId()}</p>
      </EuiFlexItem>
    );
  }

  function getVersionSection(ontology: Ontology): ReactElement | null {
    if (!ontology.getVersion()) return null;
    return (
      <EuiFlexItem>
        <b>Version:</b>
        <p>{ontology.getVersion()}</p>
      </EuiFlexItem>
    );
  }

  function getNumClassesSection(ontology: Ontology): ReactElement | null {
    if (!ontology.getNumClasses()) return null;
    return (
      <EuiFlexItem>
        <b>Number of classes:</b>
        <p>{ontology.getNumClasses().toLocaleString()}</p>
      </EuiFlexItem>
    );
  }

  /**
   * Get logo from annotation 'depicted_by'
   */
  function getLogoSection(ontology: Ontology): ReactElement | null {
    try {
      const logos = ontology.getAnnotationById("depicted_by");

      if (!logos || logos.length === 0) return null;

      const logoUrl = logos[0]?.value;
      if (!logoUrl) return null;

      return (
        <EuiFlexItem>
          <b>Logo:</b>
          <div>
            <img
              src={logoUrl}
              alt={"ontology logo"}
              className={"ontology-logo"}
            />
          </div>
        </EuiFlexItem>
      );

      /**
       * Happens when legacy API or annotations config is missing
       */
    } catch (e) {
      return null;
    }
  }
  function getCreatorsSection(ontology: Ontology): ReactElement {
    return (
      <>
        {ontology.getCreators().length > 0 && (
          <>
            <EuiFlexItem>
              <b>Creators:</b>
              {ontology.getCreators().length > 1 ? (
                <>
                  <ul>
                    {ontology.getCreators().map((creator) => {
                      return (
                        <li key={creator + randomString()}>
                          <EntityLink
                            parentEntity={ontology}
                            linkedEntities={ontology.getLinkedEntities()}
                            iri={creator}
                            showBadges={showBadges}
                            onNavigates={onNavigates}
                          />
                        </li>
                      );
                    })}
                  </ul>
                  <p></p>
                </>
              ) : (
                <p>
                  <EntityLink
                    parentEntity={ontology}
                    linkedEntities={ontology.getLinkedEntities()}
                    iri={ontology.getCreators()[0]}
                    showBadges={showBadges}
                    onNavigates={onNavigates}
                  />
                </p>
              )}
            </EuiFlexItem>
            <EuiSpacer />
          </>
        )}
      </>
    );
  }

  function getAnnotationSections(thing: Thing): OntologyInfoSection[] {
    return thing.getAnnotationPredicates().flatMap((annoKey) => {
      const annos = thing.getAnnotationById(annoKey);
      if (annos.length == 0) return [];

      const title = capitalize(
        deUnderscore(deCamelCase(thing.getAnnotationTitleById(annoKey))),
      );

      return [
        {
          id: annoKey,
          title,
          content: (
            <EuiFlexItem grow={false}>
              <b>{title}:</b>
              {/* Annotation values can be long (e.g. many contributors or a
                  long description), so they scroll after a few lines. */}
              <div
                className="ontology-info-scrollable"
                data-testid={`ontology-info-section-${annoKey}`}
              >
                {annos.length > 1 ? (
                  <ul>
                    {annos.map((annotation) => {
                      return (
                        <li key={randomString()} id={annotation.value}>
                          <RenderedReified
                            parentEntity={thing}
                            reified={annotation}
                            showBadges={showBadges}
                            onNavigates={onNavigates}
                          />
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p>
                    <RenderedReified
                      parentEntity={thing}
                      reified={annos[0]}
                      showBadges={showBadges}
                      onNavigates={onNavigates}
                    />
                  </p>
                )}
              </div>
            </EuiFlexItem>
          ),
        },
      ];
    });
  }

  /**
   * All sections in the order they are shown. Ids of the fixed sections are
   * documented in OntologyInfoHiddenSectionsObj (app/types.ts).
   */
  function getSections(ontology: Ontology): OntologyInfoSection[] {
    return [
      {
        id: "ontologyIri",
        title: "Ontology IRI",
        content: getOntologyIriSection(ontology),
      },
      {
        id: "versionIri",
        title: "Version IRI",
        content: getVersionIriSection(ontology),
      },
      {
        id: "lastLoaded",
        title: "Last loaded",
        content: getLastLoadSection(ontology),
      },
      // TODO: Do we want the following on the information widget?
      // Ebi does not have them there, but on other parts of the entity page
      {
        id: "ontologyId",
        title: "Ontology ID",
        content: getOntologyIdSection(ontology),
      },
      {
        id: "version",
        title: "Version",
        content: getVersionSection(ontology),
      },
      {
        id: "numberOfClasses",
        title: "Number of classes",
        content: getNumClassesSection(ontology),
      },
      { id: "logo", title: "Logo", content: getLogoSection(ontology) },
      // getCreatorsSection is not used: creators are listed in the annotations
      ...getAnnotationSections(ontology),
    ];
  }

  function renderSections(sections: OntologyInfoSection[]): ReactNode {
    return sections.map((section) => (
      <Fragment key={section.id}>{section.content}</Fragment>
    ));
  }

  function renderContent(ontology: Ontology): ReactNode {
    // sections without data have null content and are left out, so they
    // don't produce an empty right column
    const visibleSections = getSections(ontology).filter(
      (section) =>
        section.content != null && !sectionMatches(hiddenSectionNames, section),
    );
    const rightSections = visibleSections.filter((section) =>
      sectionMatches(rightColumnSectionNames, section),
    );

    if (rightSections.length === 0) {
      return (
        <EuiText className="ontology-info-content" {...rest}>
          {renderSections(visibleSections)}
        </EuiText>
      );
    }

    const mainSections = visibleSections.filter(
      (section) => !rightSections.includes(section),
    );

    // Two columns; when there is not enough room for both, the right column
    // wraps below the main one (see .ontology-info-columns in tssStyles.css).
    return (
      <div className="ontology-info-columns" {...rest}>
        {mainSections.length > 0 && (
          <EuiText className="ontology-info-content ontology-info-column-main">
            {renderSections(mainSections)}
          </EuiText>
        )}
        <EuiText
          className="ontology-info-content ontology-info-column-right"
          data-testid="ontology-info-right-column"
        >
          {renderSections(rightSections)}
        </EuiText>
      </div>
    );
  }

  return (
    <div className={finalClassName} data-testid="ontology-info">
      <EuiCard
        title={hasTitle ? "Ontology Information" : ""}
        layout="horizontal"
        style={width ? { width: width } : {}}
      >
        {isLoading && <EuiLoadingSpinner size={"s"} />}
        {ontology !== undefined && renderContent(ontology)}
        {error !== undefined && (
          <EuiText>{getErrorMessageToDisplay(error, "information")}</EuiText>
        )}
      </EuiCard>
    </div>
  );
}

function WrappedOntologyInfoPresentation(
  props: OntologyInfoPresentationProps,
): React.JSX.Element {
  return (
    <EuiProvider colorMode="light" globalStyles={false}>
      <OntologyInfoPresentation {...props} />
    </EuiProvider>
  );
}

export { OntologyInfoPresentation, WrappedOntologyInfoPresentation };
