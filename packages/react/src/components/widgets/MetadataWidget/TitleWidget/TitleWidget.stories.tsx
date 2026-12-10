import type { Meta, StoryObj } from "@storybook/react-vite";
import { TitleDescription } from "../../../../app/widgetDescriptions";
import { TitleWidget } from "./TitleWidget";
import {
  DefiningOntologyUnavailableArgs,
  IncorrectIriWithoutDefaultValueArgs,
  OntologyTitleArgs,
  OntologyTitleCustomLinkArgs,
  OntologyTitleCustomOnNavigateArgs,
  SelectingDefiningOntologyArgs,
  TitleWidgetDefaultArgs,
  TitleWidgetStoryArgTypes,
  TitleWidgetStoryArgs,
  TitleWidgetWithTitleTextArgs,
  WithStylesArgs,
  WithoutStylesArgs,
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

export const OntologyTitle: Story = {
  args: OntologyTitleArgs,
};

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const TitleWidgetWithTitleText: Story = {
  args: TitleWidgetWithTitleTextArgs,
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
