import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../app/util";
import { EntityRelationsDescription } from "../../../app/widgetDescriptions";
import { WrappedEntityRelationsPresentation } from "./EntityRelationsPresentation";
import { EntityRelationsWidget } from "./EntityRelationsWidget";
import {
  EntityRelationsErrorProps,
  EntityRelationsLoadingProps,
  EntityRelationsWidgetStoryArgs,
  EntityRelationsWidgetStoryArgTypes,
  SubEntityOfArgs,
} from "./EntityRelationsWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityRelationsWidget",
  component: EntityRelationsWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: EntityRelationsDescription,
      },
    },
  },
  argTypes: EntityRelationsWidgetStoryArgTypes,
  args: EntityRelationsWidgetStoryArgs,
} satisfies Meta<typeof EntityRelationsWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SubEntityOf: Story = {
  args: SubEntityOfArgs,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => (
    <WrappedEntityRelationsPresentation {...EntityRelationsLoadingProps} />
  ),
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => (
    <WrappedEntityRelationsPresentation {...EntityRelationsErrorProps} />
  ),
  parameters: { controls: { disable: true } },
};
