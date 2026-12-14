import { notFound } from "next/navigation";

// Minden más útvonal egy nyelven belül (pl. /hu/valami) a nyelvi 404 oldalra fut.
// (Mivel a root layout a [locale] szegmensben van, ezt a 404 tartalmat a Next a böngészőben
// rendereli ki; a HTTP státusz ettől még 404.)
export default function CatchAll() {
  notFound();
}
