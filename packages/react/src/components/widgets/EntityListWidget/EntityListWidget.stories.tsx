import type { Meta, StoryObj } from "@storybook/react";
import { EntityListDescription } from "../../../app/widgetDescriptions";
import { WrappedEntityListPresentation } from "./EntityListPresentation";
import { WrappedEntityListWidget } from "./EntityListWidget";
import {
  EntityListErrorProps,
  EntityListLoadingProps,
  EntityListWidgetMeshTermsArgs,
  EntityListWidgetStoryArgTypes,
} from "./EntityListWidgetStories";

const meta: Meta = {
  title: "Search/EntityListWidget",
  component: WrappedEntityListWidget,
  argTypes: EntityListWidgetStoryArgTypes,
  args: EntityListWidgetMeshTermsArgs,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: EntityListDescription,
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedEntityListPresentation {...EntityListLoadingProps} />,
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => <WrappedEntityListPresentation {...EntityListErrorProps} />,
  parameters: { controls: { disable: true } },
};
