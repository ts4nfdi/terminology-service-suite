import type { Meta, StoryObj } from "@storybook/react-vite";
import { TitleDescription } from "../../../../app/widgetDescriptions";
import { TitlePresentation } from "./TitlePresentation";
import { TitleWidget } from "./TitleWidget";
import {
  DefiningOntologyUnavailableArgs,
  IncorrectIriWithoutDefaultValueArgs,
  TitleLoadingProps,
  TitleWidgetDefaultArgs,
  TitleWidgetStoryArgTypes,
  TitleWidgetStoryArgs,
} from "./TitleWidgetStories";

const meta = {
  title: "Entity Metadata/TitleWidget",
  component: TitleWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: TitleDescription,
      },
    },
  },
  argTypes: TitleWidgetStoryArgTypes,
  args: TitleWidgetStoryArgs,
} satisfies Meta<typeof TitleWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TitleWidgetDefault: Story = {
  args: TitleWidgetDefaultArgs,
};

export const IncorrectIriWithDefaultValue: Story = {
  args: IncorrectIriWithoutDefaultValueArgs,
};

export const IncorrectIriWithoutDefaultValue: Story = {
  args: IncorrectIriWithoutDefaultValueArgs,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <TitlePresentation {...TitleLoadingProps} />,
  parameters: { controls: { disable: true } },
};
