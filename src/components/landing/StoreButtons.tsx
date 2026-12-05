import { useState, type SVGProps } from "react";
import { Play } from "lucide-react";

function AppleLogo({ className }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";

export type DownloadNotice = null | "app-store" | "google-play" | "general";

const stores = [
  { id: "app-store" as const, Icon: AppleLogo },
  { id: "google-play" as const, Icon: Play },
];

export function DownloadNoticeDialog({
  notice,
  onClose,
}: {
  notice: DownloadNotice;
  onClose: () => void;
}) {
  const { t } = useT();
  const [shown, setShown] = useState<Exclude<DownloadNotice, null>>("general");
  if (notice !== null && notice !== shown) setShown(notice);
  const body =
    shown === "app-store"
      ? t.download.appStoreBody
      : shown === "google-play"
        ? t.download.playBody
        : t.download.generalBody;

  return (
    <Dialog
      open={notice !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-md rounded-3xl border-border bg-white p-8 sm:rounded-3xl">
        <DialogHeader className="items-start space-y-0 text-left">
          <span className="mb-4 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-foreground">
            {t.download.badge}
          </span>
          <DialogTitle className="font-display text-3xl font-extrabold tracking-tight text-ink">
            {t.download.title}
          </DialogTitle>
          <DialogDescription className="pt-3 text-base leading-relaxed text-ink/70">
            {body}
          </DialogDescription>
        </DialogHeader>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t.download.close}
        </button>
      </DialogContent>
    </Dialog>
  );
}

export function StoreButtons() {
  const [notice, setNotice] = useState<DownloadNotice>(null);
  const { t } = useT();
  const labels = {
    "app-store": { kicker: t.download.appStoreKicker, name: t.download.appStoreName },
    "google-play": { kicker: t.download.playKicker, name: t.download.playName },
  };

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        {stores.map(({ id, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setNotice(id)}
            className="flex items-center gap-3 rounded-full bg-white px-6 py-3 text-left text-ink shadow-sm transition-transform hover:scale-[1.03] hover:shadow-md"
          >
            <Icon className="h-7 w-7 shrink-0" strokeWidth={1.75} aria-hidden />
            <span className="leading-tight">
              <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-ink/70">
                {labels[id].kicker}
              </span>
              <span className="block text-lg font-semibold">{labels[id].name}</span>
            </span>
          </button>
        ))}
      </div>
      <DownloadNoticeDialog notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}
