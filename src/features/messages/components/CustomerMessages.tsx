"use client";
import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { Button } from "@/components/ui/Button";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import type { CustomerMessage } from "../customer-messages.types";
export function CustomerMessages({
  messages,
  onSend,
  onBack,
}: {
  messages?: readonly CustomerMessage[];
  onSend?: (text: string) => Promise<void>;
  onBack?: () => void;
}) {
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function send() {
    if (!draft.trim() || !onSend || busy) return;
    setBusy(true);
    setError("");
    try {
      await onSend(draft.trim());
      setDraft("");
    } catch {
      setError("Message not sent. Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader
        title="Messages"
        description="Communicate with your service team"
        breadcrumbs={[]}
        icon={<MessageSquare className="size-4" />}
        onBack={onBack}
      />
      <SectionCard title="Conversation">
        {messages?.length ? (
          <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[90%] rounded-xl p-3 ${m.outgoing ? "self-end bg-primary/15" : "self-start bg-muted"}`}
              >
                <p className="text-xs text-muted-foreground">{m.sender}</p>
                <p className="mt-1 whitespace-pre-wrap break-words text-sm">
                  {m.text}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">{m.date}</p>
              </div>
            ))}
          </div>
        ) : (
          <RecordEmpty
            message={
              messages ? "No messages yet" : "Messaging is not connected yet."
            }
            icon={<MessageSquare className="size-5" />}
          />
        )}
      </SectionCard>
      <SectionCard title="Send a Message">
        <form
          className="space-y-2 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <div className="flex flex-wrap items-end gap-2 sm:flex-nowrap">
            <textarea
              aria-label="Message"
              placeholder="Type your message…"
              rows={3}
              maxLength={4000}
              disabled={!onSend || busy}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-border bg-background p-3 text-sm wt-focus-ring disabled:opacity-60"
            />
            <Button
              type="submit"
              disabled={!onSend || busy || !draft.trim()}
              className="gap-2 text-sm"
            >
              <Send className="size-4" />
              Send
            </Button>
          </div>
          {error && (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          )}
        </form>
      </SectionCard>
    </div>
  );
}
