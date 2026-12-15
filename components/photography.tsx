type ImageProps = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  portrait?: boolean;
};

export function Photo({ name, alt, sizes = "(max-width: 760px) 100vw, 55vw", priority = false, portrait = false }: ImageProps) {
  const base = "/images/" + name;
  const webp = name.endsWith("-refreshed");
  const width = portrait ? 1066 : 1600;
  const medium = portrait ? 960 : 1200;
  return <img
    src={base + (webp ? ".webp" : ".avif")}
    srcSet={webp ? undefined : `${base}-640.avif 640w, ${base}-${medium}.avif ${medium}w, ${base}.avif ${width}w`}
    sizes={webp ? undefined : sizes}
    width={width} height={portrait ? 1600 : 1066} alt={alt}
    loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />;
}
