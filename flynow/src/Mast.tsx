import type { City } from "./services/catalog";
export function Scene({
  city,
  picture = 5,
}: {
  city?: City;
  picture?: number;
}) {
  return (
    <div className="scene">
      {city?.cover ? (
        <img src={city.cover.src} alt={"Vista de " + city.name} />
      ) : (
        <>
          <img src={"/temas/" + picture + ".webp"} alt="" />
          <span>Ilustração</span>
        </>
      )}
    </div>
  );
}
export default function Mast({
  title,
  picture,
}: {
  title: string;
  picture: number;
}) {
  return (
    <div className="mast">
      <Scene picture={picture} />
      <h1>{title}</h1>
    </div>
  );
}
