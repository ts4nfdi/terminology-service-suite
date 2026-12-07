import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResourcesDescription } from "../../../app/widgetDescriptions";
import { ResourcesWidget } from "./ResourcesWidget";
import {
  FAIRagroCollectionArgs,
  ResourcesWidget1Args,
  ResourcesWidgetLogosArgs,
  ResourcesWidgetStoryArgs,
  ResourcesWidgetStoryArgTypes,
  WithActionsArgs,
} from "./ResourcesWidgetStories";

const meta = {
  title: "Ontology Metadata/ResourcesWidget",
  component: ResourcesWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: ResourcesDescription,
      },
    },
  },
  argTypes: ResourcesWidgetStoryArgTypes,
  args: ResourcesWidgetStoryArgs,
} satisfies Meta<typeof ResourcesWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ResourcesWidget1 = {
  name: "Default",
  args: ResourcesWidget1Args,
};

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
