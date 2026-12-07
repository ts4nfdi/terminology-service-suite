import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  SearchResultsListWidget,
  SearchResultsListWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { SearchResultsListDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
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
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/SearchResultsListWidget/SearchResultsListWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}
// @ts-ignore
const meta: Meta<SearchResultsListWidgetProps> = {
  title: "Search/SearchResultsListWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: SearchResultsListDescription,
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: SearchResultsListWidgetProps) => {
    const num = getIncNum();

    return `
<div id="search_results_list_widget_container_${num}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createSearchResultsList(
    {
        api:"${args.api}",
        query:"${args.query}",
        parameter:"${args.parameter}",
        initialItemsPerPage:${args.initialItemsPerPage},
        itemsPerPageOptions:[${args.itemsPerPageOptions}],
        targetLink:"${args.targetLink}",
        useLegacy:"${args.useLegacy}",
        onNavigateToOntology:${args.onNavigateToOntology},
        OnNavigateToSearchResult:${args.OnNavigateToSearchResult},
        className:"${args.className}"
    },
    document.querySelector('#search_results_list_widget_container_${num}')
)
</script>
        `;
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
