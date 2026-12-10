import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBarDescription } from "../../../app/widgetDescriptions";
import { SearchBarWidget } from "./SearchBarWidget";
import {
  SearchBarWidgetDefaultArgs,
  SearchBarWidgetStoryArgsReact,
  SearchBarWidgetStoryArgTypes,
} from "./SearchBarWidgetStories";

const meta = {
  title: "Search/SearchBarWidget",
  component: SearchBarWidget,
  parameters: {
    docs: {
      description: {
        component: SearchBarDescription,
      },
    },
  },
  argTypes: SearchBarWidgetStoryArgTypes,
  args: SearchBarWidgetStoryArgsReact,
} satisfies Meta<typeof SearchBarWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SearchBarWidgetDefault: Story = {
  args: SearchBarWidgetDefaultArgs,
};
