import type { Meta, StoryObj } from "@storybook/react-vite";
import { AutocompleteDescription } from "../../../app/widgetDescriptions";
import "../../../style/tssStyles.css";
import { AutocompleteWidget } from "./AutocompleteWidget";
import {
  AllowAddingCustomTermsArgs,
  AllowMultipleTermsArgs,
  AutocompleteWidgetStoryArgTypes,
  AutocompleteWidgetStoryArgsReact,
  InitialSearchQueryArgs,
  SubtreeDirectAndIndirectSubtypesArgs,
  SubtreeDirectSubtypesArgs,
  TibDataPlantArgs,
  TibNFDI4CHEMArgs,
  WithCustomValueArgs,
  WithDefaultsArgs,
  WithDefaultsCompactArgs,
  WithDescriptionAndShortFormArgs,
  WithGermanInputArgs,
  WithInvalidValueArgs,
  WithLongFormArgs,
  WithMultipleValuesArgs,
  WithPreselectedMultipleValuesOLS4Args,
  WithPreselectedValueAndUnresolvedIriOLS3Args,
  WithPreselectedValueOLS4v2Args,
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

export const WithDefaultsCompact: Story = {
  args: WithDefaultsCompactArgs,
};

export const WithPreselectedValueOLS4v2: Story = {
  args: WithPreselectedValueOLS4v2Args,
};

export const WithPreselectedValueAndUnresolvedIriOLS3: Story = {
  args: WithPreselectedValueAndUnresolvedIriOLS3Args,
};

export const WithPreselectedMultipleValuesOLS4: Story = {
  args: WithPreselectedMultipleValuesOLS4Args,
};

export const WithCustomValue: Story = {
  args: WithCustomValueArgs,
};

export const WithInvalidValue: Story = {
  args: WithInvalidValueArgs,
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
