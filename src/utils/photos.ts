const PHOTOS = import.meta.glob<string>("../assets/clothes/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export const getPhotoUrl = (fileName: string): string | undefined =>
  PHOTOS[`../assets/clothes/${fileName}`];
