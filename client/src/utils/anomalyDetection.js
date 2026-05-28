export function detectAnomaly(

  speed,
  safetyScore

) {

  /* HIGH SPEED + LOW SAFETY */

  if (

    speed > 100 &&

    safetyScore < 50

  ) {

    return {

      detected: true,

      level: "high",

      message:
        "Suspicious movement detected",

    };

  }

  /* MODERATE */

  if (

    speed > 70 &&

    safetyScore < 70

  ) {

    return {

      detected: true,

      level: "moderate",

      message:
        "Unusual activity detected",

    };

  }

  return {

    detected: false,

    level: "safe",

    message:
      "No anomaly detected",

  };

}