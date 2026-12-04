"use client";

import { EuiProvider } from "@elastic/eui";
import { QueryClient, QueryClientProvider, useQuery } from "react-query";
import { GATEWAY_API_MOD_ENDPOINT } from "../../../app/globals";
import { CollectionInfoPresentation } from "./CollectionInfoPresentation";

const COLLECTIONS_API = GATEWAY_API_MOD_ENDPOINT + "collections";

export type CollectionTerminology = {
  uri: string;
  label: string;
  source: string;
  type: string;
};

export type CollectionStatistics = {
  created: string;
  count: Record<string, number>;
};

export type CollectionInfo = {
  label: string;
  creator: string;
  description: string;
  collaborators: string[];
  terminologies: CollectionTerminology[];
  statistics: CollectionStatistics[];
  "@id": string;
  "collection:isPublic": boolean;
};

export type CollectionInfoWidgetProps = {
  /**
   * ID of the collection to retrieve from the TS4NFDI API Gateway.
   */
  collectionId: string;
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
};

async function getCollection(collectionId: string): Promise<CollectionInfo> {
  const requestUrl = new URL(COLLECTIONS_API);
  requestUrl.searchParams.set("id", collectionId);

  const response = await fetch(requestUrl);
  if (!response.ok) {
    throw new Error(
      `Collection information could not be loaded (${response.status}).`,
    );
  }

  return response.json() as Promise<CollectionInfo>;
}

function CollectionInfoWidget({
  collectionId,
  detailsHref,
  onViewDetails,
  className,
}: CollectionInfoWidgetProps): React.JSX.Element {
  const {
    data: collection,
    isLoading,
    error,
  } = useQuery<CollectionInfo, Error>(
    ["collectionInfo", collectionId],
    () => getCollection(collectionId),
    {
      enabled: collectionId.trim().length > 0,
    },
  );

  return (
    <CollectionInfoPresentation
      collection={collection}
      onViewDetails={onViewDetails}
      detailsHref={detailsHref}
      className={className}
      isLoading={isLoading}
      error={
        collectionId.trim().length === 0
          ? new Error("A collection ID is required.")
          : error
      }
    />
  );
}

function WrappedCollectionInfoWidget(
  props: CollectionInfoWidgetProps,
): React.JSX.Element {
  const queryClient = new QueryClient();

  return (
    <EuiProvider colorMode="light">
      <QueryClientProvider client={queryClient}>
        <CollectionInfoWidget
          collectionId={props.collectionId}
          detailsHref={props.detailsHref}
          onViewDetails={props.onViewDetails}
          className={props.className}
        />
      </QueryClientProvider>
    </EuiProvider>
  );
}

export { CollectionInfoWidget, WrappedCollectionInfoWidget };
