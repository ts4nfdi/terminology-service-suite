import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchResultsListDescription } from "../../../app/widgetDescriptions";
import { SearchResultsListWidget } from "./SearchResultsListWidget";
import {
  ApiGatewayArgs,
  ApiGatewayWithFAIRAgroCollectionArgs,
  ApiGatewayWithNFDI4HealthCollectionArgs,
  DefaultArgs,
  NavigateToSearchResultArgs,
  NFDI4HealthArgs,
  OpenEnergyPlatformArgs,
  SearchResultsListWidgetStoryArgs,
  SearchResultsListWidgetStoryArgTypes,
  TibDataPlantArgs,
  TibNFDI4CHEMArgs,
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

export const ApiGateway: Story = {
  args: ApiGatewayArgs,
};

export const ApiGatewayWithFAIRAgroCollection: Story = {
  args: ApiGatewayWithFAIRAgroCollectionArgs,
};

export const ApiGatewayWithNFDI4HealthCollection: Story = {
  args: ApiGatewayWithNFDI4HealthCollectionArgs,
};

export const NavigateToSearchResult: Story = {
  args: NavigateToSearchResultArgs,
};

export const NFDI4Health: Story = {
  args: NFDI4HealthArgs,
};

export const TibNFDI4CHEM: Story = {
  args: TibNFDI4CHEMArgs,
};

export const TibDataPlant: Story = {
  args: TibDataPlantArgs,
};

export const OpenEnergyPlatform: Story = {
  args: OpenEnergyPlatformArgs,
};
