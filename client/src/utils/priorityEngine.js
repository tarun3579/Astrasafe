export function calculatePriority(

  safetyScore,
  anomalyDetected,
  sosTriggered

) {

  /* CRITICAL */

  if (

    safetyScore < 40 &&

    anomalyDetected &&

    sosTriggered

  ) {

    return {

      level: "critical",

      score: 100,

      message:
        "Critical emergency detected",

    };

  }

  /* HIGH */

  if (

    safetyScore < 60 &&

    anomalyDetected

  ) {

    return {

      level: "high",

      score: 80,

      message:
        "High risk situation",

    };

  }

  /* MODERATE */

  if (safetyScore < 80) {

    return {

      level: "moderate",

      score: 60,

      message:
        "Moderate safety concern",

    };

  }

  /* SAFE */

  return {

    level: "safe",

    score: 20,

    message:
      "Environment stable",

  };

}