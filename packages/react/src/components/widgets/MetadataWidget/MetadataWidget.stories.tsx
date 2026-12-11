// @ts-ignore

import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../app/util";
import { MetadataDescription } from "../../../app/widgetDescriptions";
import { MetadataWidget } from "./MetadataWidget";
import {
  DefiningOntologyUnavailableArgs,
  MetadataWidget1Args,
  MetadataWidgetGroupedArgTypes,
  MetadataWidgetStoryArgs,
} from "./MetadataWidgetStories";

const meta: Meta<typeof MetadataWidget> = {
  title: "Entity Metadata/MetadataWidget",
  component: MetadataWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: MetadataDescription,
      },
    },
  },
  argTypes: MetadataWidgetGroupedArgTypes,
  args: MetadataWidgetStoryArgs,
} satisfies Meta<typeof MetadataWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const MetadataWidget1: Story = {
  name: "Metadata Widget",
  args: { ...MetadataWidget1Args, className: "ts4nfdi-metadata-style" },
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};
