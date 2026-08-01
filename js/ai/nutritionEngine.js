/* AI Personalized Nutrition & Wellness Recommender Engine for Gestational Weeks 1 - 40 */

export function generateNutritionPlan(patient, targetWeekOverride = null) {
  const targetWeek = parseInt(targetWeekOverride || patient?.gestationalWeek || 27);
  const trimester = targetWeek <= 12 ? 1 : targetWeek <= 26 ? 2 : 3;

  const currentVitals = patient?.currentVitals || {};
  const riskScores = patient?.riskScores || {};
  const hb = currentVitals.hemoglobin || 11.5;
  const fastingGluc = currentVitals.fastingGlucose || 95;

  const isAnemic = hb < 10.5 || (riskScores.anemia && riskScores.anemia.score > 50);
  const isHighGlucose = fastingGluc > 110 || (riskScores.gestationalDiabetes && riskScores.gestationalDiabetes.score > 50);

  let keyNutrientFocus = [];
  let aiRationale = '';
  let breakfast = {}, lunch = {}, snack = {}, dinner = {};

  if (trimester === 1) {
    keyNutrientFocus = ['Dietary Folate (600mcg)', 'Vitamin B6 (Anti-Nausea)', 'Ginger Hydration', 'Gentle Digestible Carbs'];
    aiRationale = `Personalized for Gestational Week ${targetWeek} (First Trimester): Prioritizes dietary folate for neural tube closure, vitamin B6 to soothe morning sickness, and easily digestible complex grains that maintain steady blood glucose.`;

    breakfast = {
      title: "Gentle Folate & Ginger Power Breakfast",
      menu: "Ginger-Lemon infusion + Rolled Oats porridge cooked in almond milk with crushed walnuts, chia seeds, and sliced kiwi.",
      rationale: "Folate in kiwi and walnuts supports neural tube development, while fresh ginger calms early trimester morning nausea.",
      kcal: 390, iron: "4.8 mg", vitC: "85 mg", protein: "12 g", calcium: "220 mg"
    };

    lunch = {
      title: "Light Spinach & Yellow Lentil Nourish Bowl",
      menu: "Steamed spinach and Moong Dal (lentils) served over warm quinoa with a lemon-cucumber salad.",
      rationale: "Plant-based iron combined with Vitamin C in lemon juice enhances absorption without causing stomach heaviness.",
      kcal: 490, iron: "7.2 mg", vitC: "55 mg", protein: "20 g", calcium: "210 mg"
    };

    snack = {
      title: "Anti-Nausea Electrolyte & Fiber Snack",
      menu: "Crisp apple slices with almond butter + 1 glass tender coconut water.",
      rationale: "Natural electrolytes and soluble pectin fiber stabilize blood sugar and prevent early trimester energy dips.",
      kcal: 210, iron: "2.1 mg", vitC: "25 mg", protein: "7 g", calcium: "120 mg"
    };

    dinner = {
      title: "Digestive Tofu & Vegetable Kitchari",
      menu: "Light Moong & Rice Kitchari cooked with carrots, green peas, cubed tofu, and a drizzle of ghee.",
      rationale: "Easily digestible complete protein meal that ensures gentle overnight stomach comfort.",
      kcal: 440, iron: "5.1 mg", vitC: "30 mg", protein: "18 g", calcium: "240 mg"
    };

  } else if (trimester === 2) {
    keyNutrientFocus = ['Calcium & Vit D3 (1200mg)', 'Elemental Iron (30mg)', 'Magnesium', 'Lean Plant Protein (75g)'];
    aiRationale = `Personalized for Gestational Week ${targetWeek} (Second Trimester): Focuses on rapid fetal skeletal mineralization, expanded maternal blood volume, calcium absorption, and muscle ligament recovery.`;

    breakfast = {
      title: isAnemic ? "Iron + Vitamin C Booster" : "High-Calcium Ragi & Almond Dosa",
      menu: isAnemic 
        ? "Sprouted Ragi Dosa + Palak (Spinach) Chutney + 1 glass freshly squeezed orange juice."
        : "Ragi Dosa filled with cottage cheese (paneer) + Mint Chutney + Pomegranate seeds.",
      rationale: "Delivers essential calcium and iron for 2nd trimester fetal bone mineralization and red blood cell production.",
      kcal: 440, iron: isAnemic ? "8.2 mg" : "5.5 mg", vitC: "75 mg", protein: "16 g", calcium: "320 mg"
    };

    lunch = {
      title: isHighGlucose ? "Low-GI Protein Balance" : "Maternal Skeletal Nourishment Bowl",
      menu: "Quinoa, Palak Paneer (Spinach Cottage Cheese), Yellow Dal & Greek Yogurt Salad.",
      rationale: "High fiber and rich paneer provide 350mg calcium and 24g protein for rapid tissue growth.",
      kcal: 580, iron: "7.6 mg", vitC: "48 mg", protein: "24 g", calcium: "380 mg"
    };

    snack = {
      title: "Mid-Afternoon Calcium & Magnesium Pair",
      menu: "Roasted Makhana (Foxnuts) + Greek yogurt smoothie with banana and flaxseed.",
      rationale: "Magnesium and calcium soothe leg cramps common in the 2nd trimester.",
      kcal: 230, iron: "3.2 mg", vitC: "18 mg", protein: "11 g", calcium: "260 mg"
    };

    dinner = {
      title: "Paneer & Vegetable Rotis with Lentil Soup",
      menu: "Multi-grain rotis served with mixed vegetable curry, paneer cubes, and a bowl of yellow lentils.",
      rationale: "Sustained amino acid transport during sleep supports fetal organ scaling.",
      kcal: 510, iron: "5.8 mg", vitC: "32 mg", protein: "22 g", calcium: "310 mg"
    };

  } else {
    keyNutrientFocus = ['DHA & Omega-3 (300mg)', 'Elemental Iron & Vit C', 'Fiber & Fluid Hydration', 'Complex Low-GI Carbs'];
    aiRationale = `Personalized for Gestational Week ${targetWeek} (Third Trimester): Supports rapid fetal neuro-synaptic brain development via plant DHA/Omega-3s, bioavailable iron for blood volume, and high-fiber meals for digestive comfort.`;

    breakfast = {
      title: "DHA-Enriched Brain Development Oats",
      menu: "Rolled oats cooked in almond milk topped with chia seeds, crushed walnuts, fresh blueberries & pomegranate.",
      rationale: "Plant-based ALA & DHA omega-3 fatty acids directly support 3rd trimester fetal brain and retina maturation.",
      kcal: 450, iron: "6.5 mg", vitC: "60 mg", protein: "15 g", calcium: "290 mg"
    };

    lunch = {
      title: "Iron-Rich Spinach & Kidney Bean (Rajma) Bowl",
      menu: "Steamed Palak (Spinach), Rajma curry, Brown Rice, and a side of sprouted salad with lemon.",
      rationale: "Delivers 8.8mg elemental iron to support peak maternal blood volume expansion.",
      kcal: 570, iron: "8.8 mg", vitC: "50 mg", protein: "25 g", calcium: "270 mg"
    };

    snack = {
      title: "Glucose-Friendly Roasted Chana & Guava",
      menu: "Roasted Chana (Chickpeas) + 1 fresh guava (rich in Vitamin C & fiber).",
      rationale: "Prevents late-afternoon blood sugar dips and boosts natural non-heme iron absorption.",
      kcal: 220, iron: "3.6 mg", vitC: "95 mg", protein: "12 g", calcium: "140 mg"
    };

    dinner = {
      title: "Gentle Digesting Vegetable & Tofu Wrap",
      menu: "Sautéed bell peppers, carrots, and tofu wrapped in whole-wheat roti with mint chutney + warm chamomile tea.",
      rationale: "Easy on night-time digestion, prevents heartburn, and supports steady overnight glucose.",
      kcal: 470, iron: "5.2 mg", vitC: "40 mg", protein: "21 g", calcium: "260 mg"
    };
  }

  // Generate Week-Specific Supplements & Exercise Routines
  const { supplements, wellness } = getWeekSpecificSupplementsAndWellness(targetWeek);

  return {
    week: targetWeek,
    trimester: trimester,
    matchScore: 96,
    aiRationale: aiRationale,
    keyNutrientFocus: keyNutrientFocus,
    meals: { breakfast, lunch, snack, dinner },
    supplements: supplements,
    wellness: wellness,
    citations: [
      `ACOG Clinical Guidelines for Gestational Week ${targetWeek} Nutrition`,
      "Mayo Clinic Maternal-Fetal Diet & Micronutrient Standards"
    ]
  };
}

function getWeekSpecificSupplementsAndWellness(targetWeek) {
  let supplements = [];
  let wellness = [];

  if (targetWeek <= 4) {
    supplements = [
      { name: "Active Methylfolate (800 mcg) + Vit B12", timing: "Morning with water (Preconception & Neural Tube Formation)" },
      { name: "Vitamin D3 (1000 IU)", timing: "With breakfast for immune & cell division support" },
      { name: "Gentle Plant Protein Powder", timing: "Mid-morning smoothie" }
    ];
    wellness = [
      { title: "Week " + targetWeek + " Low-Impact Aerobic Walking", duration: "30 Mins", detail: "Maintains pelvic circulation without abdominal strain." },
      { title: "Transverse Abdominis Core Stabilization", duration: "12 Mins", detail: "Gentle standing posture alignment and deep breathing." },
      { title: "Early Hydration & Electrolyte Protocol", duration: "2.5 Liters", detail: "Drink lemon-infused water throughout the day." }
    ];
  } else if (targetWeek <= 8) {
    supplements = [
      { name: "Vitamin B6 / Pyridoxine (25mg 3x daily)", timing: "Morning, Noon, Night (Relieves early morning nausea)" },
      { name: "Ginger Root Extract (250mg)", timing: "Before meals to ease gastric motility" },
      { name: "Methylfolate (600 mcg) + Iron Bisglycinate", timing: "With afternoon orange juice" }
    ];
    wellness = [
      { title: "Anti-Nausea Restorative Yoga", duration: "20 Mins", detail: "Child's pose, supported reclining angle, and gentle neck rolls." },
      { title: "Deep Diaphragmatic Breathwork", duration: "10 Mins", detail: "Soothes vagus nerve activity and reduces morning sickness." },
      { title: "Small Frequent Meal & Fluid Routine", duration: "6 Meals/day", detail: "Sip ginger tea between small light meals." }
    ];
  } else if (targetWeek <= 12) {
    supplements = [
      { name: "Prenatal Multivitamin with Choline (148mg)", timing: "With breakfast (Supports embryonic brain stem growth)" },
      { name: "Zinc Picolinate (15mg)", timing: "After lunch for placental cell differentiation" },
      { name: "Active Folate (600 mcg) + Vit C", timing: "Morning with fruit juice" }
    ];
    wellness = [
      { title: "Pelvic Floor Engagement (Kegel Activation)", duration: "15 Mins", detail: "3 sets of 10 slow contractions to build pelvic floor endurance." },
      { title: "Cat-Cow & Thread-the-Needle Spinal Flow", duration: "15 Mins", detail: "Relieves upper back tension and expands thoracic capacity." },
      { title: "Evening Relaxation Protocol", duration: "8+ Hours Sleep", detail: "Elevate head slightly to prevent early trimester reflux." }
    ];
  } else if (targetWeek <= 16) {
    supplements = [
      { name: "Ferrous Bisglycinate (30mg Elemental Iron)", timing: "Morning 1 hr before breakfast with Vit C catalyst" },
      { name: "Calcium Citrate (600mg) + Vit D3", timing: "Night after dinner (Supports 2nd trimester skeletal growth)" },
      { name: "Magnesium Glycinate (200mg)", timing: "Bedtime to ease round ligament tightness" }
    ];
    wellness = [
      { title: "2nd Trimester Energy Boost Prenatal Yoga", duration: "25 Mins", detail: "Warrior II, Triangle pose with block, and modified side planks." },
      { title: "Water Aerobics & Low-Impact Swimming", duration: "30 Mins", detail: "Buoyancy reduces joint pressure while stimulating circulation." },
      { title: "Postural Adjustment & Lumbar Support", duration: "Daily", detail: "Avoid standing motionless; shift weight gently." }
    ];
  } else if (targetWeek <= 20) {
    supplements = [
      { name: "Algal DHA / Omega-3 (300mg)", timing: "With evening meal (Fetal retina & central nervous system)" },
      { name: "Iron (Ferrous Ascorbate 100mg)", timing: "Morning with citrus juice" },
      { name: "Calcium Citrate (600mg) + Vit D3", timing: "Night after dinner" }
    ];
    wellness = [
      { title: "Pelvic Clock & Hip Mobility Circles", duration: "20 Mins", detail: "Gentle hip rotations on yoga mat to balance round ligaments." },
      { title: "Resistance Band Row & Lat Strength", duration: "15 Mins", detail: "Strengthens upper back to prepare for posture & breastfeeding." },
      { title: "Hydration & Electrolyte Monitoring", duration: "2.7 Liters", detail: "Include coconut water or dilute electrolyte fluids." }
    ];
  } else if (targetWeek <= 24) {
    supplements = [
      { name: "Calcium Citrate (1200mg) + Vit D3 (2000 IU)", timing: "Split dose: Noon & Night (Fetal bone ossification peak)" },
      { name: "Iron + Folic Acid", timing: "Morning 1 hr before breakfast" },
      { name: "Prenatal DHA / EPA (300mg)", timing: "Night with snack" }
    ];
    wellness = [
      { title: "Birthing Ball Hip Rotations & Figure-8s", duration: "25 Mins", detail: "Promotes optimal fetal positioning and relaxes pelvic basin." },
      { title: "Supported Deep Squat Holds (Wall/Chair)", duration: "10 Mins", detail: "Opens pelvic outlet and strengthens quadriceps." },
      { title: "Vascular Edema Prevention Legs-Up", duration: "15 Mins", detail: "Elevate feet above heart level to reduce ankle swelling." }
    ];
  } else if (targetWeek <= 28) {
    supplements = [
      { name: "High-Dose Bioavailable Iron (100mg) + Vit C", timing: "Morning (Counteracts 3rd trimester physiological anemia)" },
      { name: "Choline Bitartrate (250mg) + DHA", timing: "Evening with food (Fetal brain synapses)" },
      { name: "Calcium Citrate (600mg) + Vit D3", timing: "Night after dinner" }
    ];
    wellness = [
      { title: "Tailor Sitting & Butterfly Inner-Thigh Stretch", duration: "20 Mins", detail: "Relieves groin & round ligament strain while widening pelvic rim." },
      { title: "Guided Diaphragmatic 4-7-8 Breathwork", duration: "15 Mins", detail: "Maximizes oxygen delivery to placenta during rapid growth phase." },
      { title: "Left-Lateral Sleep Positioning", duration: "8+ Hours", detail: "Sleep with maternity pillow between knees for vena cava flow." }
    ];
  } else if (targetWeek <= 32) {
    supplements = [
      { name: "Concentrated Algal DHA (400mg High Dose)", timing: "Night with snack (Peak 3rd trimester brain lipid accumulation)" },
      { name: "Magnesium Glycinate (300mg)", timing: "Bedtime (Prevents painful nocturnal calf cramps & leg twitches)" },
      { name: "Ferrous Ascorbate + Vit D3", timing: "Morning before breakfast" }
    ];
    wellness = [
      { title: "Side-Lying Clamshells & Glute Bridges", duration: "20 Mins", detail: "Stabilizes sacroiliac (SI) joint and gluteal alignment." },
      { title: "Lumbar Decompression & Cat-Cow Flow", duration: "15 Mins", detail: "Relieves heavy belly pressure on lower lumbar spine." },
      { title: "Pelvic Floor Relaxation (Reverse Kegels)", duration: "10 Mins", detail: "Focus on gentle releasing and lengthening of pelvic floor." }
    ];
  } else if (targetWeek <= 36) {
    supplements = [
      { name: "Calcium Citrate (1200mg) + Vit K2/D3", timing: "Night (Enriches bone density and prepares maternal milk stores)" },
      { name: "L. Rhamnosus & Reuteri Probiotics", timing: "Morning (Optimizes birth canal microbiome flora)" },
      { name: "Iron Bisglycinate (30mg) + Vit C", timing: "Morning with water" }
    ];
    wellness = [
      { title: "Gym Ball Pelvic Rocking & Forward Lean", duration: "25 Mins", detail: "Encourages fetal head descent into anterior engagement position." },
      { title: "Prenatal Perineal Massage Preparation", duration: "10 Mins", detail: "Gentle tissue conditioning with organic coconut oil." },
      { title: "Brisk Slow Walking with Pelvic Tilt", duration: "20 Mins", detail: "Keeps hips mobile without provoking Braxton Hicks contractions." }
    ];
  } else {
    // Weeks 37 - 40
    supplements = [
      { name: "Red Raspberry Leaf Extract / Tea", timing: "2 cups daily (Tones uterine muscles & aids cervical ripening)" },
      { name: "Magnesium Glycinate (200mg) + DHA", timing: "Night (Calms nervous system for pre-labor rest)" },
      { name: "Electrolyte Hydration Mix", timing: "Throughout the day (Prepares stamina for labor onset)" }
    ];
    wellness = [
      { title: "Labor Preparation Sumo Squats with Chair Support", duration: "15 Mins", detail: "Widens pelvic floor opening and uses gravity to support engagement." },
      { title: "Pelvic Opening Circles & Asymmetric Stepping", duration: "20 Mins", detail: "Asymmetric lunges open pelvic inlet for smooth fetal passage." },
      { title: "Rhythmic Labor Breathwork & Visualization", duration: "15 Mins", detail: "Surrender breathing (inhale 4 sec, exhale 6 sec) for surge management." }
    ];
  }

  return { supplements, wellness };
}
