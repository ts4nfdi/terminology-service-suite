import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataContentDescription } from "../../../app/widgetDescriptions";
import { WrappedDataContentPresentation } from "./DataContentPresentation";
import { DataContentWidget } from "./DataContentWidget";
import {
  DataContentLoadingProps,
  DataContentWidgetStoryArgs,
  DataContentWidgetStoryArgTypes,
  ErrorDataContentWidgetArgs,
  NFDI4HealthDataContentWidgetArgs,
} from "./DataContentWidgetStories";

const meta = {
  title: "Terminology Service/DataContentWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: DataContentDescription,
      },
    },
  },
  component: DataContentWidget,
  argTypes: DataContentWidgetStoryArgTypes,
  args: DataContentWidgetStoryArgs,
} satisfies Meta<typeof DataContentWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NFDI4HealthDataContentWidget: Story = {
  name: "SemLookP NFDI4Health",
  args: NFDI4HealthDataContentWidgetArgs,
};

export const ErrorDataContentWidget: Story = {
  name: "Wrong API URL",
  args: ErrorDataContentWidgetArgs,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedDataContentPresentation {...DataContentLoadingProps} />,
  parameters: { controls: { disable: true } },
};
