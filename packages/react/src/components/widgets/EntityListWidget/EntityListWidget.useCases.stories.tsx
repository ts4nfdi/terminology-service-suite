import type { Meta, StoryObj } from "@storybook/react";
import {
  serverCheckBeforeEach,
  withServerCheck,
} from "../../../stories/serverCheck";
import { WrappedEntityListWidget } from "./EntityListWidget";
import {
  entityListIndividualsPlay,
  EntityListWidgetIndividualsArgs,
  EntityListWidgetMeshTermsArgs,
  EntityListWidgetStoryArgs,
  EntityListWidgetStoryArgTypes,
} from "./EntityListWidgetStories";

const meta: Meta = {
  title: "Search/EntityListWidget/Use Cases",
  component: WrappedEntityListWidget,
  tags: ["!autodocs"],
  argTypes: EntityListWidgetStoryArgTypes,
  args: EntityListWidgetStoryArgs,
  parameters: {
    layout: "centered",
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Classes: Story = {
  args: EntityListWidgetMeshTermsArgs,
};

export const Individuals: Story = {
  args: EntityListWidgetIndividualsArgs,
  beforeEach: serverCheckBeforeEach,
  play: withServerCheck(entityListIndividualsPlay),
};
