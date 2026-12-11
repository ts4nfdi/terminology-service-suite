import type { Meta, StoryObj } from "@storybook/react-vite";
import { DescriptionDescription } from "../../../../app/widgetDescriptions";
import { WrappedDescriptionPresentation } from "./DescriptionPresentation";
import { DescriptionWidget } from "./DescriptionWidget";
import {
  DefiningOntologyUnavailableArgs,
  DescriptionLoadingProps,
  DescriptionWidget1Args,
  DescriptionWidgetStoryArgs,
  DescriptionWidgetStoryArgTypes,
  ErrorFetchingDataArgs,
} from "./DescriptionWidgetStories";

const meta = {
  title: "Entity Metadata/DescriptionWidget",
  component: DescriptionWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: DescriptionDescription,
      },
    },
  },
  argTypes: DescriptionWidgetStoryArgTypes,
  args: DescriptionWidgetStoryArgs,
} satisfies Meta<typeof DescriptionWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DescriptionWidget1: Story = {
  args: DescriptionWidget1Args,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};

export const ErrorFetchingData: Story = {
  args: ErrorFetchingDataArgs,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedDescriptionPresentation {...DescriptionLoadingProps} />,
  parameters: { controls: { disable: true } },
};
