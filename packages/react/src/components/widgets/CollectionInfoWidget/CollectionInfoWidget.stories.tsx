import type { Meta, StoryObj } from "@storybook/react-vite";
import { CollectionInfoPresentation } from "./CollectionInfoPresentation";
import { CollectionInfoWidget } from "./CollectionInfoWidget";
import {
  CollectionInfoWidgetErrorArgs,
  CollectionInfoWidgetPrivateArgs,
  CollectionInfoWidgetStoryArgs,
  CollectionInfoWidgetStoryArgTypes,
} from "./CollectionInfoWidgetStories";

const meta = {
  title: "API Gateway/CollectionInfoWidget",
  component: CollectionInfoWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Displays metadata, statistics, and included terminologies for a TS4NFDI collection.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "min(860px, calc(100vw - 32px))" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: CollectionInfoWidgetStoryArgTypes,
  args: CollectionInfoWidgetStoryArgs,
} satisfies Meta<typeof CollectionInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CollectionInfoWidgetPrivate: Story = {
  name: "Private Collection",
  args: CollectionInfoWidgetPrivateArgs,
};

export const CollectionInfoWidgetError: Story = {
  name: "Error",
  args: CollectionInfoWidgetErrorArgs,
};

export const CollectionInfoWidgetLoading: Story = {
  name: "Loading",
  render: () => <CollectionInfoPresentation isLoading />,
};
