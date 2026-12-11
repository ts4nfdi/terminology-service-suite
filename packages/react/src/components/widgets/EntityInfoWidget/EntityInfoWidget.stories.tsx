import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityInfoDescription } from "../../../app/widgetDescriptions";
import { WrappedEntityInfoPresentation } from "./EntityInfoPresentation";
import { EntityInfoWidget } from "./EntityInfoWidget";
import {
  EntityInfoErrorProps,
  EntityInfoLoadingProps,
  EntityInfoWidgetStoryArgs,
  EntityInfoWidgetStoryArgTypes,
  TermInfoWidgetArgs,
} from "./EntityInfoWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityInfoWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: EntityInfoDescription,
      },
    },
  },
  component: EntityInfoWidget,
  argTypes: EntityInfoWidgetStoryArgTypes,
  args: EntityInfoWidgetStoryArgs,
} satisfies Meta<typeof EntityInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TermInfoWidget: Story = {
  args: TermInfoWidgetArgs,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedEntityInfoPresentation {...EntityInfoLoadingProps} />,
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => <WrappedEntityInfoPresentation {...EntityInfoErrorProps} />,
  parameters: { controls: { disable: true } },
};
