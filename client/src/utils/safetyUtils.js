/* DISTANCE */

export function calculateDistance(

  lat1,
  lon1,
  lat2,
  lon2

) {

  const R = 6371;

  const dLat =
    (lat2 - lat1) *
    (Math.PI / 180);

  const dLon =
    (lon2 - lon1) *
    (Math.PI / 180);

  const a =

    Math.sin(dLat / 2) *
    Math.sin(dLat / 2)

    +

    Math.cos(lat1 * Math.PI / 180)

    *

    Math.cos(lat2 * Math.PI / 180)

    *

    Math.sin(dLon / 2)

    *

    Math.sin(dLon / 2);

  const c =
    2 * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return R * c;
}

/* SAFETY SCORE */

export function getSafetyScore(
  userLocation,
  dangerZones
) {

  if (!userLocation) {

    return 100;
  }

  let score = 100;

  dangerZones.forEach((zone) => {

    const distance =
      calculateDistance(

        userLocation.latitude,
        userLocation.longitude,

        zone.latitude,
        zone.longitude

      );

    /* WITHIN 5 KM */

    if (distance < 5) {

      if (zone.riskLevel === "high") {

        score -= 40;

      } else {

        score -= 20;

      }

    }

  });

  return Math.max(score, 0);
}