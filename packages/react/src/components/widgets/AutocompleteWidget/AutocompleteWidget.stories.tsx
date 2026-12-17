import type { Meta, StoryObj } from "@storybook/react-vite";
import { AutocompleteDescription } from "../../../app/widgetDescriptions";
import { AutocompleteWidget } from "./AutocompleteWidget";
import {
  AutocompleteWidgetStoryArgTypes,
  AutocompleteWidgetStoryArgsReact,
  WithDefaultsArgs,
  WithInvalidValueArgs,
} from "./AutocompleteWidgetStories";

const meta = {
  title: "Search/AutocompleteWidget",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: AutocompleteDescription,
      },
    },
  },
  component: AutocompleteWidget,
  argTypes: AutocompleteWidgetStoryArgTypes,
  args: AutocompleteWidgetStoryArgsReact,
} satisfies Meta<typeof AutocompleteWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithDefaults: Story = {
  args: WithDefaultsArgs,
};

export const WithInvalidValue: Story = {
  args: WithInvalidValueArgs,
};
