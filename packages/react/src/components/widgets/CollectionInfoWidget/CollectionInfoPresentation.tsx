"use client";

import {
  copyToClipboard,
  EuiBadge,
  EuiBadgeGroup,
  EuiButton,
  EuiButtonIcon,
  EuiCallOut,
  EuiDescriptionList,
  EuiFlexGroup,
  EuiFlexItem,
  EuiLink,
  EuiLoadingSpinner,
  EuiPanel,
  EuiProvider,
  EuiScreenReaderOnly,
  EuiSpacer,
  EuiText,
  EuiTitle,
  EuiToolTip,
} from "@elastic/eui";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import "../../../style/ts4nfdiStyles/ts4nfdiCollectionInfoStyle.css";
import type { CollectionInfo } from "./CollectionInfoWidget";

const COLLECTION_ID_PREFIX = "https://w3id.org/ts4nfdi/collection/";

const STATISTIC_LABELS: Record<string, string> = {
  "http://www.w3.org/2002/07/owl#Class": "Classes",
  "http://www.w3.org/1999/02/22-rdf-syntax-ns#Property": "Properties",
  "http://www.w3.org/2002/07/owl#NamedIndividual": "Named individuals",
  "http://www.w3.org/2004/02/skos/core#Concept": "Concepts",
};
const STATISTIC_ORDER = Object.keys(STATISTIC_LABELS);
const COPY_FEEDBACK_MS = 2000;
const VISIBLE_TERMINOLOGIES = 3;

export type CollectionInfoPresentationProps = {
  collection?: CollectionInfo;
  /**
   * Unmodified API response, used for the JSON download.
   * Falls back to `collection` if omitted.
   */
  rawResponse?: unknown;
  /**
   * URL of the detail page. Renders "View details" as a real link, so
   * "open in new tab" works.
   */
  detailsHref?: string;
  /**
   * Called when the user clicks "View details", e.g. to use the router of the
   * host application. If `detailsHref` is also set, a normal click calls this
   * instead of following the link.
   */
  onViewDetails?: (collection: CollectionInfo) => void;
  /**
   * CSS class for styling. Set no value or an empty string for the TS4NFDI
   * styling. Set 'none' for the basic Elastic UI styling (recommended for
   * apps based on Elastic UI).
   */
  className?: string;
  isLoading?: boolean;
  error?: Error | null;
};

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);

  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(date);
}

function getCreatorUrl(creator: string): string | undefined {
  return /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/i.test(creator)
    ? `https://orcid.org/${creator}`
    : undefined;
}

function getIdentifiers(collection: CollectionInfo): {
  collectionId?: string;
  uuid?: string;
} {
  const record = collection as unknown as Record<string, unknown>;
  const read = (key: string): string | undefined =>
    typeof record[key] === "string" && record[key]
      ? (record[key] as string)
      : undefined;

  const id = read("@id") ?? read("id");
  const uuid = read("uuid") ?? id?.split("/").filter(Boolean).pop();
  const collectionId = id?.startsWith("http")
    ? id
    : uuid && `${COLLECTION_ID_PREFIX}${uuid}`;

  return { collectionId, uuid };
}

function downloadJson(data: unknown, fileName: string): void {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timeout = setTimeout(() => setIsCopied(false), COPY_FEEDBACK_MS);
    return () => clearTimeout(timeout);
  }, [isCopied]);

  return (
    <>
      <EuiToolTip content={isCopied ? "Copied!" : `Copy ${label}`}>
        <EuiButtonIcon
          iconType={isCopied ? "check" : "copyClipboard"}
          size="xs"
          color={isCopied ? "success" : "text"}
          display={isCopied ? "base" : "empty"}
          onClick={() => setIsCopied(copyToClipboard(value))}
          aria-label={`Copy ${label}`}
        />
      </EuiToolTip>
      <EuiScreenReaderOnly>
        <span role="status">{isCopied ? `${label} copied` : ""}</span>
      </EuiScreenReaderOnly>
    </>
  );
}

function CopyableField({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  /** If set, the value is rendered as an external link before the copy button. */
  href?: string;
}) {
  return (
    <span className="ts4nfdi-collection-info__field">
      {href ? (
        <EuiLink href={href} target="_blank" external>
          {value}
        </EuiLink>
      ) : (
        <span>{value}</span>
      )}
      <CopyButton label={label} value={value} />
    </span>
  );
}

function TerminologyBadges({
  terminologies,
}: {
  terminologies: CollectionInfo["terminologies"];
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hiddenCount = terminologies.length - VISIBLE_TERMINOLOGIES;
  const visible = isExpanded
    ? terminologies
    : terminologies.slice(0, VISIBLE_TERMINOLOGIES);

  if (terminologies.length === 0) {
    return (
      <EuiText color="subdued" size="s">
        <p>No terminologies are included in this collection.</p>
      </EuiText>
    );
  }

  return (
    <EuiBadgeGroup gutterSize="s">
      {visible.map((terminology) => (
        <EuiBadge
          key={`${terminology.source}-${terminology.uri}`}
          color="hollow"
          href={terminology.uri}
          target="_blank"
          title={terminology.uri}
        >
          {terminology.label} ({terminology.source})
        </EuiBadge>
      ))}
      {hiddenCount > 0 && (
        <EuiBadge
          color="text"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          onClickAriaLabel={
            isExpanded
              ? "Show fewer terminologies"
              : `Show ${hiddenCount} more terminologies`
          }
        >
          {isExpanded ? "Show less" : `+${hiddenCount} more`}
        </EuiBadge>
      )}
    </EuiBadgeGroup>
  );
}

function CollectionInfoPresentation({
  collection,
  rawResponse,
  detailsHref,
  onViewDetails,
  className,
  isLoading,
  error,
}: CollectionInfoPresentationProps): React.JSX.Element {
  const finalClassName = className || "ts4nfdi-collection-info";

  if (isLoading) {
    return (
      <EuiPanel
        className={finalClassName}
        hasBorder
        paddingSize="l"
        data-testid="collection-info"
      >
        <div
          className="ts4nfdi-collection-info__status"
          role="status"
          aria-live="polite"
        >
          <EuiLoadingSpinner size="m" />
          <span>Loading collection information…</span>
        </div>
      </EuiPanel>
    );
  }

  if (error) {
    return (
      <div className={finalClassName} data-testid="collection-info">
        <EuiCallOut
          title="Collection information unavailable"
          color="danger"
          iconType="error"
        >
          <p>{error.message}</p>
        </EuiCallOut>
      </div>
    );
  }

  if (!collection) {
    return <></>;
  }

  const { collectionId, uuid } = getIdentifiers(collection);
  const creatorUrl = getCreatorUrl(collection.creator);
  const latestStatistics = [...(collection.statistics ?? [])].sort((a, b) =>
    String(b.created).localeCompare(String(a.created)),
  )[0];
  const rank = (key: string) => {
    const index = STATISTIC_ORDER.indexOf(key);
    return index === -1 ? STATISTIC_ORDER.length : index;
  };
  const statisticEntries = Object.entries(latestStatistics?.count ?? {}).sort(
    ([a], [b]) => rank(a) - rank(b),
  );

  const handleViewDetails = (event: MouseEvent) => {
    if (!onViewDetails) return;
    if (
      detailsHref &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    ) {
      return;
    }
    event.preventDefault();
    onViewDetails(collection);
  };
  const hasDetails = Boolean(detailsHref || onViewDetails);
  const listItems = [
    {
      title: "Collection ID",
      description: collectionId ? (
        <CopyableField
          label="Collection ID"
          value={collectionId}
          href={collectionId}
        />
      ) : (
        <EuiText size="s" color="subdued">
          Not specified
        </EuiText>
      ),
    },
    {
      title: "UUID",
      description: uuid ? (
        <CopyableField label="UUID" value={uuid} />
      ) : (
        <EuiText size="s" color="subdued">
          Not specified
        </EuiText>
      ),
    },
    {
      title: "Created by",
      description: creatorUrl ? (
        <EuiLink href={creatorUrl} target="_blank" external>
          {collection.creator}
        </EuiLink>
      ) : (
        collection.creator
      ),
    },
  ];

  return (
    <EuiPanel
      className={finalClassName}
      hasBorder
      paddingSize="l"
      data-testid="collection-info"
    >
      <header className="ts4nfdi-collection-info__header">
        <div>
          <EuiFlexGroup>
            <EuiFlexItem grow={false}>
              <EuiTitle size="m">
                <h2>{collection.label}</h2>
              </EuiTitle>
            </EuiFlexItem>

            <EuiFlexItem grow={false}>
              {hasDetails &&
                (detailsHref ? (
                  <EuiButton
                    size="s"
                    color="text"
                    href={detailsHref}
                    onClick={handleViewDetails}
                  >
                    View details
                  </EuiButton>
                ) : (
                  <EuiButton size="s" color="text" onClick={handleViewDetails}>
                    View details
                  </EuiButton>
                ))}
            </EuiFlexItem>
          </EuiFlexGroup>

          <EuiSpacer size="xs" />
          <EuiFlexItem grow={false}>
            <EuiText color="subdued" size="s">
              <p>{collection.description}</p>
            </EuiText>
          </EuiFlexItem>
        </div>

        <EuiBadge
          color={collection["collection:isPublic"] ? "text" : "hollow"}
          iconType={collection["collection:isPublic"] ? "eye" : "eyeSlash"}
          iconSide="right"
        >
          {collection["collection:isPublic"]
            ? "Public collection"
            : "Private collection"}
        </EuiBadge>
        <EuiToolTip content="Download JSON">
          <EuiButtonIcon
            iconType="download"
            display="base"
            size="s"
            color="text"
            aria-label="Download collection as JSON"
            onClick={() =>
              downloadJson(
                rawResponse ?? collection,
                `collection_${uuid ?? "info"}.json`,
              )
            }
          />
        </EuiToolTip>
      </header>

      <EuiSpacer size="m" />

      <div className="ts4nfdi-collection-info__body">
        <div className="ts4nfdi-collection-info__details">
          <EuiDescriptionList
            type="column"
            compressed
            listItems={listItems}
            columnWidths={[1, 3]}
          />

          <EuiSpacer size="m" />

          <div className="ts4nfdi-collection-info__terminology-row">
            <EuiTitle size="xxs">
              <h3>Terminologies:</h3>
            </EuiTitle>
            <TerminologyBadges terminologies={collection.terminologies} />
          </div>

          {statisticEntries.length > 0 && (
            <>
              <EuiSpacer size="l" />
              <div className="ts4nfdi-collection-info__terminology-row">
                <EuiTitle size="xxs">
                  <h3>Collection statistics</h3>
                </EuiTitle>

                {latestStatistics && (
                  <p>
                    <i>Updated {formatDate(latestStatistics.created)}</i>
                  </p>
                )}
              </div>
              <EuiSpacer size="s" />
              <EuiFlexGroup
                className="ts4nfdi-collection-info__statistics"
                gutterSize="s"
                responsive
                wrap
              >
                {statisticEntries.map(([key, value]) => (
                  <EuiFlexItem key={key}>
                    <div className="ts4nfdi-collection-info__statistic">
                      <span>
                        {STATISTIC_LABELS[key] ??
                          key.split(/[#/]/)[key.split(/[#/]/).length - 1]}
                      </span>
                      <strong>{value.toLocaleString()}</strong>
                    </div>
                  </EuiFlexItem>
                ))}
              </EuiFlexGroup>
            </>
          )}
        </div>
      </div>
    </EuiPanel>
  );
}

function WrappedCollectionInfoPresentation(
  props: CollectionInfoPresentationProps,
): React.JSX.Element {
  return (
    <EuiProvider colorMode="light" globalStyles={false}>
      <CollectionInfoPresentation {...props} />
    </EuiProvider>
  );
}

export { CollectionInfoPresentation, WrappedCollectionInfoPresentation };
