import { ArgTypes } from "@storybook/react";
import { classNameArgType } from "../../../stories/storyArgs";
import { CollectionInfoWidgetProps } from "./CollectionInfoWidget";

export const CollectionInfoWidgetStoryArgTypes: ArgTypes<CollectionInfoWidgetProps> =
  {
    collectionId: {
      required: true,
      description: "ID of the collection to display.",
      control: {
        type: "text",
      },
      table: {
        type: {
          summary: "string",
        },
      },
    },
    className: {
      ...classNameArgType.className,
      table: {
        defaultValue: { summary: "ts4nfdi-collection-info" },
        type: { summary: "string" },
      },
    },
  };

export const CollectionInfoWidgetStoryArgs = {
  collectionId: "2e755479-67bb-411b-9e42-e40d56625178",
  onViewDetails: () => {
    console.log("View details clicked");
  },
};

export const CollectionInfoWidgetPrivateArgs = {
  collectionId: "ff903fa1-9e2a-4753-b3db-53ef5f88a673",
  onViewDetails: () => {
    console.log("View details clicked");
  },
};

export const CollectionInfoWidgetErrorArgs = {
  collectionId: "ff903fa1-9e2a-4753-b3db-53ef5f88a67",
  onViewDetails: () => {
    console.log("View details clicked");
  },
};

export const CollectionInfoWidgetLoadingArgs = {
  collectionId: "ff903fa1-9e2a-4753-b3db-53ef5f88a67",
  onViewDetails: () => {
    console.log("View details clicked");
  },
};
