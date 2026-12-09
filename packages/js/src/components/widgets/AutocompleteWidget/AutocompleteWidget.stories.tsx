import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AutocompleteWidget,
  AutocompleteWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { AutocompleteDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
import {
  AllowAddingCustomTermsArgs,
  AllowMultipleTermsArgs,
  AutocompleteWidgetStoryArgsHTML,
  AutocompleteWidgetStoryArgTypes,
  InitialSearchQueryArgs,
  SubtreeDirectAndIndirectSubtypesArgs,
  SubtreeDirectSubtypesArgs,
  TeSSArgs,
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
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/AutocompleteWidget/AutocompleteWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}

const meta = {
  title: "Search/AutocompleteWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: AutocompleteDescription,
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: AutocompleteWidgetProps) => {
    const num = getIncNum();
    /**
     * A function cannot be written into the HTML string, because it may use
     * variables that do not exist on the page. It is passed through window.
     */
    (window as any)[`selectionChangedEvent_${num}`] =
      args.selectionChangedEvent;
    return `
  <div id="autocomplete_widget_container_${num}"></div>
  
  <script type="text/javascript">
  window['ts4nfdiWidgets'].createAutocomplete(
    {
        api:"${args.api}",
        parameter:"${args.parameter}",
        selectionChangedEvent:window['selectionChangedEvent_${num}'],
        preselected:${JSON.stringify(args.preselected).replace(
          /"([^"]+)":/g,
          "$1:",
        )},
        placeholder:"${args.placeholder}",
        hasShortSelectedLabel:${args.hasShortSelectedLabel},
        allowCustomTerms:${args.allowCustomTerms},
        singleSelection:${args.singleSelection},
        singleSuggestionRow:${args.singleSuggestionRow},
        showApiSource:${args.showApiSource},
        className: "${args.className}",
        initialSearchQuery: "${args.initialSearchQuery}",
        onNavigateToOntology:${args.onNavigateToOntology},
        useLegacy:${args.useLegacy},
        showEntityLinkIcon:${args.showEntityLinkIcon},
        showTypeDot:${args.showTypeDot}
    },
    document.querySelector('#autocomplete_widget_container_${num}')
  )
  </script>
        `;
  },
  argTypes: AutocompleteWidgetStoryArgTypes,
  args: AutocompleteWidgetStoryArgsHTML,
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

export const TeSS: Story = {
  name: "TeSS",
  args: TeSSArgs,
};
