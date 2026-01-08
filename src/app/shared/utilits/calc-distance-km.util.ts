export function calcDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const earthRadius = 6371;
  const distLat = ((lat2 - lat1) * Math.PI) / 180;
  const distLon = ((lon2 - lon1) * Math.PI) / 180;

  const res =
    Math.sin(distLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(distLon / 2) ** 2;

  return earthRadius * 2 * Math.atan2(Math.sqrt(res), Math.sqrt(1 - res));
}
