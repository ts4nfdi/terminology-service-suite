import type { Meta, StoryObj } from "@storybook/react-vite";
import { BreadcrumbWidget } from "./BreadcrumbWidget";
import {
  BreadcrumbWidgetStoryArgs,
  BreadcrumbWidgetStoryArgTypes,
  CustomColorsArgs,
  CustomStyleArgs,
  EntityInputArgs,
  SelectingDefiningOntologyArgs,
} from "./BreadcrumbWidgetStories";

const meta = {
  title: "Additional Entity Metadata/BreadcrumbWidget/Use Cases",
  tags: ["!autodocs"],
  component: BreadcrumbWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: BreadcrumbWidgetStoryArgTypes,
  args: BreadcrumbWidgetStoryArgs,
} satisfies Meta<typeof BreadcrumbWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const CustomColors: Story = {
  args: CustomColorsArgs,
};

export const CustomStyle: Story = {
  args: CustomStyleArgs,
};

export const EntityInput: Story = {
  args: EntityInputArgs,
};
