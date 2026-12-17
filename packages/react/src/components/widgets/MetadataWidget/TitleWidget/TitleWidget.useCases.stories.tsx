import type { Meta, StoryObj } from "@storybook/react-vite";
import { TitleWidget } from "./TitleWidget";
import {
  OntologyTitleArgs,
  OntologyTitleCustomLinkArgs,
  OntologyTitleCustomOnNavigateArgs,
  SelectingDefiningOntologyArgs,
  TitleWidgetStoryArgTypes,
  TitleWidgetStoryArgs,
  TitleWidgetWithTitleTextArgs,
  WithStylesArgs,
  WithoutStylesArgs,
} from "./TitleWidgetStories";

const meta = {
  title: "Entity Metadata/TitleWidget/Use Cases",
  tags: ["!autodocs"],
  component: TitleWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: TitleWidgetStoryArgTypes,
  args: TitleWidgetStoryArgs,
} satisfies Meta<typeof TitleWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OntologyTitle: Story = {
  args: OntologyTitleArgs,
};

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const TitleWidgetWithTitleText: Story = {
  args: TitleWidgetWithTitleTextArgs,
};

export const WithStyles: Story = {
  args: WithStylesArgs,
};

export const WithoutStyles: Story = {
  args: WithoutStylesArgs,
};

export const OntologyTitleCustomOnNavigate: Story = {
  args: OntologyTitleCustomOnNavigateArgs,
};

export const OntologyTitleCustomLink: Story = {
  args: OntologyTitleCustomLinkArgs,
};
