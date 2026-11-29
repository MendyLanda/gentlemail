import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { type DraftItem, DraftsView, ThreadDraft } from "./drafts-views";

const items: DraftItem[] = [
  { id: "d1", to: "anna@example.test", subject: "Re: Lunch on Friday", snippet: "Yes, 12:30 works. Shall we try the new place", mode: "reply", files: 0, date: "10:42" },
  { id: "d2", to: "", subject: "Quarterly report", snippet: "Here are the numbers for the last three months", mode: null, files: 2, date: "Nov 27" },
  { id: "d3", to: "bob@example.test, carol@example.test", subject: "", snippet: "", mode: "forward", files: 1, date: "Nov 12" },
];

const meta = {
  title: "Pages/Drafts",
  component: DraftsView,
  args: { mailboxId: "hello", address: "hello@acme.test", items },
} satisfies Meta<typeof DraftsView>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Newest first; one with no recipient yet, one with no subject. Each opens in the composer. */
export const List: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("3 drafts, only you see them")).toBeVisible();
    await expect(canvas.getByText("(no recipient)")).toBeVisible();
    await expect(canvas.getByText("(no subject)")).toBeVisible();
    await expect(canvas.getAllByRole("link")[0]).toHaveAttribute("href", "/mb/hello/compose?draft=d1");
  },
};

export const Empty: Story = {
  args: { items: [] },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("No drafts")).toBeVisible();
  },
};

/** A reply being written, at the end of its conversation. */
export const InConversation: StoryObj<typeof ThreadDraft> = {
  render: () => (
    <div className="max-w-3xl">
      <ThreadDraft mailboxId="hello" draft={items[0]} />
    </div>
  ),
};
