import type { Meta, StoryObj } from "@storybook/react-vite";
import { WrappedEntityProviderPresentation } from "./EntityProviderPresentation";
import {
  EntityProviderPresentationStoryArgs,
  EntityProviderPresentationStoryArgTypes,
  missingFieldsArgs,
  missingFieldsPlay,
  multipleProvidersArgs,
  withoutRawArgs,
  withoutRawPlay,
} from "./EntityProviderPresentationStories";

const meta = {
  title: "API Gateway/EntityProviderPresentation/Use Cases",
  tags: ["!autodocs"],
  component: WrappedEntityProviderPresentation,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: 520, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: EntityProviderPresentationStoryArgTypes,
  args: EntityProviderPresentationStoryArgs,
} satisfies Meta<typeof WrappedEntityProviderPresentation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const MultipleProviders: Story = {
  args: multipleProvidersArgs,
};

export const WithoutRawData: Story = {
  args: withoutRawArgs,
  play: withoutRawPlay,
};

export const MissingFields: Story = {
  args: missingFieldsArgs,
  play: missingFieldsPlay,
};
