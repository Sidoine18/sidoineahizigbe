import { Expand, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type DocumentVisualProps = {
  url: string;
  alt: string;
  caption: string;
  title: string;
  fit?: "cover" | "contain";
};

export function DocumentVisual({ url, alt, caption, title, fit = "contain" }: DocumentVisualProps) {
  return (
    <Dialog>
      <figure className="min-w-0">
        <DialogTrigger asChild>
          <Button variant="ghost" aria-label={`Agrandir : ${title}`} className="group relative block h-auto w-full overflow-hidden rounded-none border border-border bg-ivory-surface p-0">
            <img src={url} alt={alt} loading="lazy" className={`aspect-[4/3] w-full ${fit === "cover" ? "object-cover" : "object-contain"}`} />
            <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center border border-ivory/30 bg-graphite text-ivory" title="Agrandir">
              <Expand aria-hidden="true" />
            </span>
          </Button>
        </DialogTrigger>
        <figcaption className="mt-3 text-sm leading-relaxed">{caption}</figcaption>
      </figure>
      <DialogContent className="max-h-[92svh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto border-ivory/20 bg-graphite p-4 text-ivory sm:p-6">
        <DialogTitle className="pr-8 font-editorial text-2xl">{title}</DialogTitle>
        <img src={url} alt={alt} className="max-h-[65svh] w-full object-contain" />
        <DialogDescription className="text-soft-gray">{caption}</DialogDescription>
        <Button asChild variant="outline" className="justify-self-start border-ivory/30 bg-graphite text-ivory hover:bg-ivory hover:text-graphite">
          <a href={url} target="_blank" rel="noreferrer"><ExternalLink />Ouvrir l’image originale</a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}