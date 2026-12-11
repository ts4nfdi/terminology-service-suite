import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResourcesDescription } from "../../../app/widgetDescriptions";
import { WrappedResourcesPresentation } from "./ResourcesPresentation";
import { ResourcesWidget } from "./ResourcesWidget";
import {
  ResourcesErrorProps,
  ResourcesLoadingProps,
  ResourcesWidget1Args,
  ResourcesWidgetStoryArgs,
  ResourcesWidgetStoryArgTypes,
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

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedResourcesPresentation {...ResourcesLoadingProps} />,
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => <WrappedResourcesPresentation {...ResourcesErrorProps} />,
  parameters: { controls: { disable: true } },
};
