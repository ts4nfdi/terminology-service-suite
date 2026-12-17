import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResourcesWidget } from "./ResourcesWidget";
import {
  FAIRagroCollectionArgs,
  ResourcesWidgetLogosArgs,
  ResourcesWidgetStoryArgs,
  ResourcesWidgetStoryArgTypes,
  WithActionsArgs,
} from "./ResourcesWidgetStories";

const meta = {
  title: "Ontology Metadata/ResourcesWidget/Use Cases",
  tags: ["!autodocs"],
  component: ResourcesWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: ResourcesWidgetStoryArgTypes,
  args: ResourcesWidgetStoryArgs,
} satisfies Meta<typeof ResourcesWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithActions = {
  name: "With Actions",
  args: WithActionsArgs,
};

export const ResourcesWidgetLogos = {
  name: "With Logos",
  args: ResourcesWidgetLogosArgs,
};

export const FAIRagroCollection = {
  name: "FAIRagro Collection",
  args: FAIRagroCollectionArgs,
};
