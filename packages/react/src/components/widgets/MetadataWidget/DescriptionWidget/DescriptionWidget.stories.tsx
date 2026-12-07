import type { Meta, StoryObj } from "@storybook/react-vite";
import { DescriptionDescription } from "../../../../app/widgetDescriptions";
import { DescriptionWidget } from "./DescriptionWidget";
import {
  DefiningOntologyUnavailableArgs,
  DescriptionWidget1Args,
  DescriptionWidgetStoryArgs,
  DescriptionWidgetStoryArgTypes,
  ErrorFetchingDataArgs,
  SelectingDefiningOntologyArgs,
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

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};

export const ErrorFetchingData: Story = {
  args: ErrorFetchingDataArgs,
};
