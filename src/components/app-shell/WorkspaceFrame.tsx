import type { ReactNode } from "react";

type WorkspaceFrameProps = {
  sidebar: ReactNode;
  topbar: ReactNode;
  mobileNavigation?: ReactNode;
  notice?: ReactNode;
  contentClassName?: string;
  children: ReactNode;
};

export function WorkspaceFrame({
  sidebar,
  topbar,
  mobileNavigation,
  notice,
  contentClassName,
  children,
}: WorkspaceFrameProps) {
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <div className="hidden shrink-0 lg:block">{sidebar}</div>
      {mobileNavigation}
      <div className="flex min-w-0 flex-1 flex-col">
        {topbar}
        {notice}
        <main className="flex-1 overflow-y-auto">
          <div
            className={`mx-auto max-w-[1600px] px-4 py-6 md:px-6 lg:px-8${contentClassName ? ` ${contentClassName}` : ""}`}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
