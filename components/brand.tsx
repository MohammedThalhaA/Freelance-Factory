import Image from "next/image";

/** Kiwi Softwares logo: transparent kiwi bird mark beside the stacked wordmark with a gear "o". */
export function BrandMark({ size = "nav", alt = "" }: { size?: "nav" | "footer"; alt?: string }) {
  const isFooter = size === "footer";
  return (
    <span className={`inline-flex items-center ${isFooter ? "gap-3" : "gap-2"}`}>
      <Image
        src="/brand/kiwi-logo.png"
        alt={alt}
        width={488}
        height={483}
        className={isFooter ? "h-[4.25rem] w-auto tab:h-[5rem]" : "h-[3.125rem] w-auto tab:h-[3.5rem]"}
        unoptimized
        loading={isFooter ? undefined : "eager"}
      />
      <span
        className={`display flex flex-col justify-between font-semibold leading-[0.86] tracking-[-0.025em] text-white ${
          isFooter ? "text-[1.85rem] tab:text-[2.15rem]" : "text-[1.35rem] tab:text-[1.55rem]"
        }`}
      >
        <span>Kiwi</span>
        <span className="inline-flex items-baseline">
          S
          <span
            aria-hidden="true"
            className="mx-[0.02em] inline-block h-[0.76em] w-[0.76em] translate-y-[0.05em] bg-orange [mask:url('/brand/gear.svg')_center/contain_no-repeat]"
          />
          <span className="sr-only">o</span>
          ftwares
        </span>
      </span>
    </span>
  );
}
