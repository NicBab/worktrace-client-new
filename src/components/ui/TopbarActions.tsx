"use client";
import { usePathname } from "next/navigation";
import { RevisionNotifications } from "@/features/employee-portal/components/EmployeeRevisions";
import { useEmployeeRevisions } from "@/features/employee-portal/revisions/revisions";
import { useRef, useState, useSyncExternalStore } from "react";
import { Sun, Moon, Bell, CheckCheck, X, Inbox } from "lucide-react";

function subscribeToTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}

function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains("theme-light");
}

function getServerThemeSnapshot(): boolean {
  return false;
}
export function TopbarActions() {
  const pathname = usePathname();
  const employee =
    pathname === "/employee" || pathname.startsWith("/employee/");
  const revisions = useEmployeeRevisions();
  const light = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [category, setCategory] = useState("All");
  const drawer = useRef<HTMLDialogElement>(null);

  // useEffect(() => {
  //   setLight(document.documentElement.classList.contains("theme-light"));
  // }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={() => {
          document.documentElement.classList.toggle("theme-light", !light);
        }}
        className="ml-auto grid size-10 shrink-0 place-items-center rounded-md hover:bg-accent"
      >
        {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
      </button>
      <button
        type="button"
        aria-label="Notifications"
        onClick={() => drawer.current?.showModal()}
        className="relative grid size-10 shrink-0 place-items-center rounded-md hover:bg-accent"
      >
        <Bell className="size-4" />
        {employee && revisions.length > 0 && (
          <span className="absolute right-1 top-1 rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
            {revisions.length}
          </span>
        )}
      </button>
      <dialog
        ref={drawer}
        aria-label="Notifications"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (e.clientX < r.left) e.currentTarget.close();
          }
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md border-l border-border bg-popover p-0 text-popover-foreground backdrop:bg-black/80"
      >
        {employee ? (
          <div className="flex h-full flex-col">
            <header className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="text-sm font-semibold">Notifications</h2>
              <button
                type="button"
                aria-label="Close notifications"
                onClick={() => drawer.current?.close()}
              >
                <X className="size-4" />
              </button>
            </header>
            <div className="overflow-y-auto">
              <RevisionNotifications onOpen={() => drawer.current?.close()} />
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <h2 className="flex-1 text-sm font-semibold">Notifications</h2>
              <button
                disabled
                className="flex items-center gap-1 text-xs text-muted-foreground"
              >
                <CheckCheck className="size-3.5" />
                Mark all read
              </button>
              <button
                type="button"
                aria-label="Close notifications"
                onClick={() => drawer.current?.close()}
                className="rounded hover:bg-accent"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex gap-1 overflow-x-auto border-b border-border px-3 py-2">
              {[
                "All",
                "Work Order",
                "Approval",
                "Safety",
                "Inventory",
                "Billing",
                "Team",
                "System",
              ].map((label) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={category === label}
                  onClick={() => setCategory(label)}
                  className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium ${category === label ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-1 flex-col items-center gap-2 py-16 text-center">
              <Inbox className="size-7 text-muted-foreground" />
              <p className="text-sm font-medium">No notifications available</p>
              <p className="text-xs text-muted-foreground">
                Notification service is not connected yet.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
