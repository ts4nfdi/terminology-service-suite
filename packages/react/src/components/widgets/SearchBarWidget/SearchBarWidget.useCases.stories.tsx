import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBarWidget } from "./SearchBarWidget";
import {
  SearchBarWidgetStoryArgsReact,
  SearchBarWidgetStoryArgTypes,
  TibDataPlantArgs,
  TibNFDI4CHEMArgs,
} from "./SearchBarWidgetStories";

const meta = {
  title: "Search/SearchBarWidget/Use Cases",
  tags: ["!autodocs"],
  component: SearchBarWidget,
  parameters: {},
  argTypes: SearchBarWidgetStoryArgTypes,
  args: SearchBarWidgetStoryArgsReact,
} satisfies Meta<typeof SearchBarWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TibNFDI4CHEM: Story = {
  args: TibNFDI4CHEMArgs,
};

export const TibDataPlant: Story = {
  args: TibDataPlantArgs,
};
