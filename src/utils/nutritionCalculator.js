/**
 * Calculate Resting Energy Requirement (RER) and Maintenance Energy Requirement (MER)
 * based on AAHA & WSAVA nutritional assessment guidelines.
 *
 * @param {object} params
 * @param {number|string} params.weightKg - Companion weight in kilograms
 * @param {string} [params.species='Dog'] - 'Dog', 'Cat', etc.
 * @param {string} [params.lifeStage='Adult'] - 'Puppy/Kitten' | 'Adult' | 'Senior'
 * @param {boolean} [params.neutered=true] - Spayed/neutered status
 * @param {string} [params.activityLevel='Moderate'] - 'Low' | 'Moderate' | 'High'
 * @param {string} [params.goal='Maintain'] - 'Weight Loss' | 'Maintain' | 'Gain Weight'
 */
export const calculateDailyNutrition = ({
  weightKg,
  species = 'Dog',
  lifeStage = 'Adult',
  neutered = true,
  activityLevel = 'Moderate',
  goal = 'Maintain',
}) => {
  const parsed = parseFloat(weightKg);
  const w = Number.isFinite(parsed) && parsed > 0 ? parsed : 5;

  // Standard veterinary RER formula: 70 * (weight_kg ^ 0.75)
  const rer = Math.round(70 * Math.pow(w, 0.75));

  let multiplier = 1.6;
  if (species === 'Cat') {
    multiplier = neutered ? 1.2 : 1.4;
    if (goal === 'Weight Loss') multiplier = 0.8;
    if (goal === 'Gain Weight') multiplier = 1.6;
  } else {
    if (lifeStage === 'Puppy/Kitten') multiplier = 2.5;
    else if (lifeStage === 'Senior') multiplier = neutered ? 1.4 : 1.6;
    else multiplier = neutered ? 1.6 : 1.8;

    if (activityLevel === 'High') multiplier += 0.4;
    if (activityLevel === 'Low') multiplier -= 0.2;

    if (goal === 'Weight Loss') multiplier = Math.max(1.0, multiplier - 0.4);
    if (goal === 'Gain Weight') multiplier += 0.3;
  }

  const mer = Math.round(rer * multiplier);
  const estimatedCups = (mer / 375).toFixed(1);

  return {
    rer,
    mer,
    dailyKcal: mer,
    morningKcal: Math.round(mer / 2),
    eveningKcal: Math.round(mer / 2),
    estimatedCups,
  };
};
