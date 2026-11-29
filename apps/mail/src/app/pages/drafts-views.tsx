import { Paperclip, Reply, Forward } from "lucide-react";
import { t, plural } from "@lingui/core/macro";

export type DraftItem = {
  id: string;
  /** Who it's to, as typed; empty if nobody yet. */
  to: string;
  subject: string;
  snippet: string;
  mode: "reply" | "forward" | null;
  files: number;
  /** Already formatted for the reader. */
  date: string;
};

/** The Drafts folder: this person's drafts in one mailbox, newest first. Only draws its props. */
export function DraftsView({ mailboxId, address, items }: { mailboxId: string; address: string; items: DraftItem[] }) {
  return (
    <>
      <div className="border-b px-4 py-4 md:px-6">
        <h1 className="text-xl leading-tight font-semibold tracking-[-0.02em]">{t({ id: "folder.drafts", message: "Drafts" })}</h1>
        <p className="text-[13px] text-muted-foreground">
          {items.length
            ? t({ id: "drafts.count", message: plural(items.length, { one: "# draft, only you see it", other: "# drafts, only you see them" }) })
            : address}
        </p>
      </div>
      {items.length === 0 ? (
        <div className="grid flex-1 place-items-center px-6 py-24 text-center">
          <div>
            <div className="text-lg font-semibold">{t({ id: "drafts.empty", message: "No drafts" })}</div>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              {t({ id: "drafts.empty_hint", message: "What you write is saved here as you write it, until you send it. Only you see your drafts." })}
            </p>
          </div>
        </div>
      ) : (
        <ul className="divide-y">
          {items.map((d) => (
            <li key={d.id} className="relative hover:bg-accent/40">
              <a
                href={`/mb/${mailboxId}/compose?draft=${d.id}`}
                className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 px-4 py-3 md:grid-cols-[minmax(140px,220px)_minmax(0,1fr)_auto] md:px-6"
              >
                <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <span className="shrink-0 text-xs font-semibold text-destructive">{t({ id: "drafts.label", message: "Draft" })}</span>
                  <span className="truncate">{d.to || t({ id: "drafts.no_recipient", message: "(no recipient)" })}</span>
                </span>
                <span className="col-span-2 row-start-2 flex min-w-0 items-center gap-1.5 truncate md:col-span-1 md:row-start-auto">
                  {d.mode === "reply" && <Reply className="size-3.5 shrink-0 text-muted-foreground" aria-label={t({ id: "drafts.is_reply", message: "Reply" })} />}
                  {d.mode === "forward" && <Forward className="size-3.5 shrink-0 text-muted-foreground" aria-label={t({ id: "drafts.is_forward", message: "Forward" })} />}
                  <span className="truncate">
                    <span className="font-medium">{d.subject || t({ id: "common.no_subject", message: "(no subject)" })}</span>
                    {d.snippet && <span className="ml-2 text-muted-foreground">{d.snippet}</span>}
                  </span>
                </span>
                <span className="flex items-center gap-2 justify-self-end text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                  {d.files > 0 && <Paperclip className="size-3.5" aria-label={t({ id: "list.has_attachments", message: "Has attachments" })} />}
                  <time>{d.date}</time>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** A draft reply at the end of its conversation. */
export function ThreadDraft({ mailboxId, draft }: { mailboxId: string; draft: DraftItem }) {
  return (
    <a
      href={`/mb/${mailboxId}/compose?draft=${draft.id}`}
      className="block rounded-lg border border-dashed bg-card px-5 py-4 hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-violet"
    >
      <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold text-destructive">{t({ id: "drafts.label", message: "Draft" })}</span>
        <span className="min-w-0 flex-1 truncate text-muted-foreground">{draft.to}</span>
        <time className="text-xs text-muted-foreground tabular-nums">{draft.date}</time>
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{draft.snippet || t({ id: "drafts.nothing_written", message: "Nothing written yet." })}</p>
      <p className="mt-2 text-sm font-medium">{t({ id: "drafts.continue", message: "Continue writing" })}</p>
    </a>
  );
}
