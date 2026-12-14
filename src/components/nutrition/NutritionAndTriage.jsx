import React, { useState, useMemo } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  Apple,
  Calculator,
  AlertTriangle,
  Search,
  Stethoscope,
  Info,
  CheckCircle2,
  AlertOctagon,
  PhoneCall,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { toxicFoodDatabase, symptomTriageCategories } from '../../data/mockPetData';
import { calculateDailyNutrition } from '../../utils/nutritionCalculator';

export const NutritionAndTriage = () => {
  const { activePet, setActiveTab } = usePetContext();

  // Active sub-tab in this module: 'calculator' | 'toxic_foods' | 'symptom_triage'
  const [subTab, setSubTab] = useState('calculator');

  // --- 1. Calorie Calculator State ---
  const [calcWeight, setCalcWeight] = useState(activePet?.weight || 10);
  const [calcLifeStage, setCalcLifeStage] = useState('Adult');
  const [calcNeutered, setCalcNeutered] = useState(activePet?.neutered !== undefined ? activePet.neutered : true);
  const [calcActivity, setCalcActivity] = useState(activePet?.activityLevel || 'Moderate');
  const [calcGoal, setCalcGoal] = useState('Maintain');

  // Calculate RER & MER
  const { rer, mer, dailyKcal, morningKcal, eveningKcal, estimatedCups } = useMemo(
    () =>
      calculateDailyNutrition({
        weightKg: calcWeight,
        species: activePet?.species,
        lifeStage: calcLifeStage,
        neutered: calcNeutered,
        activityLevel: calcActivity,
        goal: calcGoal,
      }),
    [calcWeight, calcLifeStage, calcNeutered, calcActivity, calcGoal, activePet]
  );

  // --- 2. Toxic Food Database State ---
  const [foodSearch, setFoodSearch] = useState('');
  const [foodCategoryFilter, setFoodCategoryFilter] = useState('All');

  const filteredFoods = useMemo(() => {
    return toxicFoodDatabase.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(foodSearch.toLowerCase()) ||
        item.description.toLowerCase().includes(foodSearch.toLowerCase()) ||
        item.category.toLowerCase().includes(foodSearch.toLowerCase());

      const matchesCat =
        foodCategoryFilter === 'All' || item.safety.includes(foodCategoryFilter);

      return matchesSearch && matchesCat;
    });
  }, [foodSearch, foodCategoryFilter]);

  // --- 3. Symptom Triage State ---
  const [selectedTriageCategory, setSelectedTriageCategory] = useState(symptomTriageCategories[0].id);
  const [selectedSymptomId, setSelectedSymptomId] = useState(
    symptomTriageCategories[0].symptoms[0].id
  );

  const activeCategoryObj =
    symptomTriageCategories.find((c) => c.id === selectedTriageCategory) ||
    symptomTriageCategories[0];

  const activeSymptomObj =
    activeCategoryObj.symptoms.find((s) => s.id === selectedSymptomId) ||
    activeCategoryObj.symptoms[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-sand-100/90 border border-sand-200 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">
              <Apple className="w-3.5 h-3.5 text-forest-700" />
              <span>Nutrition Science & Clinical Triage</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-sand-900 tracking-tight">
              Nutrition, Caloric Needs & Symptom Triage
            </h1>
            <p className="text-xs sm:text-sm text-sand-600">
              Evidence-based dietary portion calculators, an instant toxic food encyclopedia, and guided veterinary symptom triage.
            </p>
          </div>

          {/* Sub Navigation Pills */}
          <div className="flex items-center bg-white p-1.5 rounded-2xl border border-sand-200 shadow-warm-xs gap-1 self-start md:self-auto">
            <button
              onClick={() => setSubTab('calculator')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'calculator'
                  ? 'bg-forest-600 text-white shadow-warm-xs'
                  : 'text-sand-600 hover:text-sand-900 hover:bg-sand-50'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Calorie Calculator</span>
            </button>

            <button
              onClick={() => setSubTab('toxic_foods')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'toxic_foods'
                  ? 'bg-forest-600 text-white shadow-warm-xs'
                  : 'text-sand-600 hover:text-sand-900 hover:bg-sand-50'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Toxic Food Index</span>
            </button>

            <button
              onClick={() => setSubTab('symptom_triage')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'symptom_triage'
                  ? 'bg-forest-600 text-white shadow-warm-xs'
                  : 'text-sand-600 hover:text-sand-900 hover:bg-sand-50'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Symptom Triage</span>
            </button>
          </div>
        </div>
      </div>

      {/* SUB-TAB 1: SCIENTIFIC CALORIE & PORTION CALCULATOR */}
      {subTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Inputs Column */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs space-y-5">
            <div>
              <h2 className="text-base font-bold text-sand-900 flex items-center gap-2">
                <Calculator className="w-4 h-4 text-forest-600" />
                <span>Metabolic Energy Calculator (RER / MER)</span>
              </h2>
              <p className="text-xs text-sand-500 mt-0.5">
                Calculated using AAHA & WSAVA nutritional assessment guidelines for {activePet?.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-sand-700 block mb-1">Current Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-sand-700 block mb-1">Life Stage</label>
                <select
                  value={calcLifeStage}
                  onChange={(e) => setCalcLifeStage(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
                >
                  <option value="Puppy/Kitten">Growth / Puppy / Kitten</option>
                  <option value="Adult">Adult (1 - 7 years)</option>
                  <option value="Senior">Senior (7+ years)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-sand-700 block mb-1">Reproductive Status</label>
                <select
                  value={calcNeutered ? 'neutered' : 'intact'}
                  onChange={(e) => setCalcNeutered(e.target.value === 'neutered')}
                  className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
                >
                  <option value="neutered">Spayed / Neutered</option>
                  <option value="intact">Intact / Breeding</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-sand-700 block mb-1">Daily Activity Level</label>
                <select
                  value={calcActivity}
                  onChange={(e) => setCalcActivity(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
                >
                  <option value="Low">Low / Moderate couch lounger</option>
                  <option value="Moderate">Moderate (1-2 walks daily)</option>
                  <option value="High">High / Active athlete / Hiking</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-sand-700 block mb-1">Weight Target Goal</label>
              <div className="grid grid-cols-3 gap-2">
                {['Weight Loss', 'Maintain', 'Gain Weight'].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setCalcGoal(goal)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      calcGoal === goal
                        ? 'bg-forest-50 border-forest-500 text-forest-900 shadow-2xs'
                        : 'border-sand-200 bg-sand-50/50 text-sand-700 hover:bg-sand-100'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Body Condition Score Visual Widget */}
            <div className="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sand-900">Body Condition Score (BCS)</span>
                <span className="font-bold text-forest-700">5 / 9 (Ideal Veterinary Condition)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-sand-200 flex overflow-hidden">
                <div className="w-1/3 bg-amber-400" title="Under ideal (1-3)" />
                <div className="w-1/3 bg-forest-600" title="Ideal (4-5)" />
                <div className="w-1/3 bg-terracotta-500" title="Over ideal (6-9)" />
              </div>
              <div className="flex justify-between text-[10px] text-sand-500">
                <span>1 - Too Thin</span>
                <span className="font-bold text-forest-700">4-5 Ideal</span>
                <span>9 - Heavy</span>
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-sand-100 pb-4 mb-4">
                <div>
                  <h3 className="text-sm font-bold text-sand-900">Calculated Dietary Target</h3>
                  <p className="text-xs text-sand-500">Optimal maintenance calories for {activePet?.name}</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-forest-100 text-forest-800">
                  {calcGoal} Goal
                </span>
              </div>

              {/* Big Calorie Display */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-forest-50 to-sand-50 border border-forest-200/80 text-center space-y-2">
                <span className="text-xs uppercase tracking-wider font-bold text-forest-700 block">
                  Recommended Daily Energy
                </span>
                <div className="text-4xl sm:text-5xl font-black text-forest-900 tracking-tight">
                  {dailyKcal.toLocaleString()}{' '}
                  <span className="text-xl sm:text-2xl font-bold text-forest-700">kcal/day</span>
                </div>
                <p className="text-xs text-sand-600 font-medium">
                  ≈ <span className="font-bold text-sand-900">{estimatedCups} cups</span> standard premium kibble / day
                </p>
              </div>

              {/* Meal Portions Split */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3.5 rounded-2xl bg-sand-50 border border-sand-200/80">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-sand-500 block">
                    Morning Meal
                  </span>
                  <span className="text-lg font-bold text-sand-900">{morningKcal} kcal</span>
                  <p className="text-[10px] text-sand-500 mt-0.5">~{(estimatedCups / 2).toFixed(2)} cups</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-sand-50 border border-sand-200/80">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-sand-500 block">
                    Evening Meal
                  </span>
                  <span className="text-lg font-bold text-sand-900">{eveningKcal} kcal</span>
                  <p className="text-[10px] text-sand-500 mt-0.5">~{(estimatedCups / 2).toFixed(2)} cups</p>
                </div>
              </div>

              {/* Veterinary Breakdown */}
              <div className="mt-4 p-3.5 rounded-2xl bg-sand-50/70 border border-sand-100 text-xs space-y-1.5 text-sand-600">
                <div className="flex justify-between">
                  <span>Basal Resting Energy (RER):</span>
                  <span className="font-bold text-sand-900">{rer} kcal</span>
                </div>
                <div className="flex justify-between">
                  <span>Maintenance Factor (MER):</span>
                  <span className="font-bold text-sand-900">{mer} kcal</span>
                </div>
                <div className="flex justify-between">
                  <span>Healthy Treat Allowance (10% Rule):</span>
                  <span className="font-bold text-forest-700">Max {Math.round(dailyKcal * 0.1)} kcal/day</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-forest-50 border border-forest-200 text-xs text-forest-900 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
              <span>
                Always adjust food portions gradually over 7 days when changing brands or caloric targets to prevent gastrointestinal upset.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: COMPREHENSIVE TOXIC FOOD DATABASE */}
      {subTab === 'toxic_foods' && (
        <div className="space-y-6">
          {/* Search & Filter Bar */}
          <div className="bg-white rounded-3xl border border-sand-200 p-5 shadow-warm-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-sand-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search food (e.g. Avocado, Chocolate, Xylitol, Grapes)..."
                value={foodSearch}
                onChange={(e) => setFoodSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {['All', 'Deadly Toxic', 'High Hazard', 'Caution', 'Safe & Healthy'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFoodCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    foodCategoryFilter === cat
                      ? 'bg-sand-900 text-white shadow-2xs'
                      : 'bg-sand-100 text-sand-700 hover:bg-sand-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFoods.map((item) => {
              const isDeadly = item.safety === 'Deadly Toxic';
              const isHigh = item.safety === 'High Hazard';
              const isCaution = item.safety === 'Caution';

              return (
                <div
                  key={item.name}
                  className={`p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                    isDeadly
                      ? 'bg-rose-50/50 border-rose-200/80 hover:border-rose-300'
                      : isHigh
                      ? 'bg-amber-50/50 border-amber-200/80 hover:border-amber-300'
                      : isCaution
                      ? 'bg-sand-50/60 border-sand-200 hover:border-sand-300'
                      : 'bg-forest-50/50 border-forest-200/80 hover:border-forest-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-sand-900">{item.name}</h4>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                          isDeadly
                            ? 'bg-rose-600 text-white'
                            : isHigh
                            ? 'bg-amber-500 text-white'
                            : isCaution
                            ? 'bg-sand-200 text-sand-800'
                            : 'bg-forest-600 text-white'
                        }`}
                      >
                        {item.safety}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold text-sand-500">
                      Risk Group: <span className="text-sand-800">{item.speciesRisk}</span>
                    </p>

                    <p className="text-xs text-sand-600 leading-relaxed">{item.description}</p>

                    <div className="pt-2 border-t border-sand-200/60 text-[11px] space-y-1">
                      <p className="text-sand-700">
                        <strong className="text-sand-900">Symptoms:</strong> {item.symptoms}
                      </p>
                      <p className="text-forest-800 font-semibold">
                        <strong>Action:</strong> {item.action}
                      </p>
                    </div>
                  </div>

                  {isDeadly && (
                    <button
                      onClick={() => setActiveTab('sos')}
                      className="mt-4 w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>24/7 ER Emergency Assistance</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: INTERACTIVE SYMPTOM TRIAGE DECISION ENGINE */}
      {subTab === 'symptom_triage' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Category & Symptom Selector (4 Cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-sand-900">1. Select Symptom Area</h3>
              <p className="text-xs text-sand-500">Guided triage evaluation for {activePet?.name}</p>
            </div>

            {/* Categories */}
            <div className="space-y-1.5">
              {symptomTriageCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedTriageCategory(cat.id);
                    setSelectedSymptomId(cat.symptoms[0].id);
                  }}
                  className={`w-full text-left p-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                    selectedTriageCategory === cat.id
                      ? 'bg-forest-600 text-white shadow-warm-xs'
                      : 'bg-sand-50 text-sand-700 hover:bg-sand-100'
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </button>
              ))}
            </div>

            {/* Symptoms in selected category */}
            <div className="pt-3 border-t border-sand-100">
              <span className="text-[11px] font-bold text-sand-500 uppercase tracking-wider block mb-2">
                Observed Condition
              </span>
              <div className="space-y-1.5">
                {activeCategoryObj.symptoms.map((symptom) => (
                  <button
                    key={symptom.id}
                    onClick={() => setSelectedSymptomId(symptom.id)}
                    className={`w-full text-left p-3 rounded-2xl text-xs font-bold transition-all cursor-pointer border ${
                      selectedSymptomId === symptom.id
                        ? 'bg-forest-50 border-forest-500 text-forest-900'
                        : 'bg-white border-sand-200 text-sand-700 hover:border-sand-300'
                    }`}
                  >
                    <span>{symptom.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Triage Recommendation Card (8 Cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-sand-200 p-6 sm:p-8 shadow-warm-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sand-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-sand-400">
                  Veterinary Triage Assessment
                </span>
                <h2 className="text-xl font-black text-sand-900 tracking-tight mt-0.5">
                  {activeSymptomObj.name}
                </h2>
              </div>

              {/* Urgency Badge */}
              <div className="shrink-0">
                {activeSymptomObj.urgency === 'emergency' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-600 text-white text-xs font-black shadow-warm-xs">
                    <AlertOctagon className="w-4 h-4" />
                    <span>EMERGENCY: Immediate ER</span>
                  </span>
                )}
                {activeSymptomObj.urgency === 'vet_soon' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-honey-500 text-white text-xs font-black shadow-warm-xs">
                    <AlertTriangle className="w-4 h-4" />
                    <span>VET VISIT: Within 24 Hours</span>
                  </span>
                )}
                {activeSymptomObj.urgency === 'monitor' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-600 text-white text-xs font-black shadow-warm-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>MONITOR AT HOME</span>
                  </span>
                )}
              </div>
            </div>

            {/* Advice Box */}
            <div className="p-4 rounded-2xl bg-sand-50 border border-sand-200">
              <h4 className="text-xs font-bold text-sand-900 uppercase tracking-wider mb-1">
                Clinical Recommendation
              </h4>
              <p className="text-xs sm:text-sm text-sand-700 leading-relaxed font-medium">
                {activeSymptomObj.advice}
              </p>
            </div>

            {/* Critical Red Flags Warning */}
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>Critical Red Flags — Seek Immediate Hospital Care if Present:</span>
              </div>
              <ul className="space-y-1.5 text-xs text-rose-950 font-medium list-disc list-inside">
                {activeSymptomObj.redFlags.map((flag, i) => (
                  <li key={i}>{flag}</li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Immediate Home Action Plan */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-sand-900 uppercase tracking-wider">
                Immediate Action Steps & First Aid
              </h4>
              <div className="space-y-2">
                {activeSymptomObj.immediateSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-sand-50/80 border border-sand-200/60 text-xs text-sand-800">
                    <span className="w-5 h-5 rounded-full bg-forest-100 text-forest-800 font-bold flex items-center justify-center shrink-0 text-[10px]">
                      {i + 1}
                    </span>
                    <span className="font-medium pt-0.5">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-4 border-t border-sand-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                onClick={() => setActiveTab('booking')}
                className="px-5 py-2.5 rounded-xl border border-sand-300 hover:bg-sand-100 text-sand-800 text-xs font-bold transition-colors cursor-pointer text-center"
              >
                Schedule Veterinary Clinic Visit
              </button>

              <button
                onClick={() => setActiveTab('sos')}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-warm-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Open 24/7 Emergency ER Dispatch</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

