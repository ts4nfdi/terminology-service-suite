import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchResultsListDescription } from "../../../app/widgetDescriptions";
import { SearchResultsListWidget } from "./SearchResultsListWidget";
import {
  DefaultArgs,
  SearchResultsListWidgetStoryArgs,
  SearchResultsListWidgetStoryArgTypes,
} from "./SearchResultsListWidgetStories";

const meta = {
  title: "Search/SearchResultsListWidget",
  component: SearchResultsListWidget,
  parameters: {
    docs: {
      description: {
        component: SearchResultsListDescription,
      },
    },
  },
  argTypes: SearchResultsListWidgetStoryArgTypes,
  args: SearchResultsListWidgetStoryArgs,
} satisfies Meta<typeof SearchResultsListWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: DefaultArgs,
};
