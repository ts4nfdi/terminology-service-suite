import type { Meta, StoryObj } from "@storybook/react-vite";
import { AutocompleteWidget } from "./AutocompleteWidget";
import {
  AllowAddingCustomTermsArgs,
  AllowMultipleTermsArgs,
  AutocompleteWidgetStoryArgTypes,
  AutocompleteWidgetStoryArgsReact,
  InitialSearchQueryArgs,
  SubtreeDirectAndIndirectSubtypesArgs,
  SubtreeDirectSubtypesArgs,
  TeSSArgs,
  TibDataPlantArgs,
  TibNFDI4CHEMArgs,
  WithCustomValueArgs,
  WithDefaultsCompactArgs,
  WithDescriptionAndShortFormArgs,
  WithGermanInputArgs,
  WithLongFormArgs,
  WithMultipleValuesArgs,
  WithPreselectedMultipleValuesOLS4Args,
  WithPreselectedValueOLS4v2Args,
} from "./AutocompleteWidgetStories";

const meta = {
  title: "Search/AutocompleteWidget/Use Cases",
  tags: ["!autodocs"],
  parameters: {},
  component: AutocompleteWidget,
  argTypes: AutocompleteWidgetStoryArgTypes,
  args: AutocompleteWidgetStoryArgsReact,
} satisfies Meta<typeof AutocompleteWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithDefaultsCompact: Story = {
  args: WithDefaultsCompactArgs,
};

export const WithPreselectedValueOLS4v2: Story = {
  args: WithPreselectedValueOLS4v2Args,
};

export const WithPreselectedMultipleValuesOLS4: Story = {
  args: WithPreselectedMultipleValuesOLS4Args,
};

export const WithCustomValue: Story = {
  args: WithCustomValueArgs,
};

export const WithGermanInput: Story = {
  args: WithGermanInputArgs,
};

export const WithDescriptionAndShortForm: Story = {
  args: WithDescriptionAndShortFormArgs,
};

export const WithLongForm: Story = {
  args: WithLongFormArgs,
};

export const AllowAddingCustomTerms: Story = {
  args: AllowAddingCustomTermsArgs,
};

export const AllowMultipleTerms: Story = {
  args: AllowMultipleTermsArgs,
};

export const WithMultipleValues: Story = {
  args: WithMultipleValuesArgs,
};

export const TibNFDI4CHEM: Story = {
  args: TibNFDI4CHEMArgs,
};

export const TibDataPlant: Story = {
  args: TibDataPlantArgs,
};

export const SubtreeDirectSubtypes: Story = {
  args: SubtreeDirectSubtypesArgs,
};

export const SubtreeDirectAndIndirectSubtypes: Story = {
  args: SubtreeDirectAndIndirectSubtypesArgs,
};

export const InitialSearchQuery: Story = {
  args: InitialSearchQueryArgs,
};

export const TeSS: Story = {
  name: "TeSS",
  args: TeSSArgs,
};
