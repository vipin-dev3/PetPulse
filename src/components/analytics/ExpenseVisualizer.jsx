import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { IndianRupee, Plus, ShoppingBag, Stethoscope, Scissors, Sparkles } from 'lucide-react';
import { formatINR } from '../../utils/formatCurrency';
import { AddExpenseModal } from './AddExpenseModal';

export const ExpenseVisualizer = () => {
  const { activePet, expenses } = usePetContext();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  if (!activePet) return null;

  // Calculate totals
  const totalAllTime = expenses.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const avgMonthly = expenses.length > 0 ? (totalAllTime / expenses.length).toFixed(0) : 0;

  // Breakdown across categories
  const totalsByCategory = expenses.reduce(
    (acc, curr) => ({
      food: acc.food + (curr.food || 0),
      vet: acc.vet + (curr.vet || 0),
      grooming: acc.grooming + (curr.grooming || 0),
      accessories: acc.accessories + (curr.accessories || 0),
    }),
    { food: 0, vet: 0, grooming: 0, accessories: 0 }
  );

  return (
    <div className="bg-white rounded-3xl border border-sand-200 p-6 sm:p-8 shadow-warm-xs mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-sand-100">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-forest-50 text-forest-700 flex items-center justify-center">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-sand-900">Petcare Expenditure Visualizer</h3>
              <p className="text-xs text-sand-500">
                Monthly breakdown across food nutrition, clinical care, grooming, and supplies
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] font-bold uppercase text-sand-400 block">Avg Monthly Spend</span>
            <span className="text-lg font-black text-sand-900">{formatINR(avgMonthly)}/mo</span>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-2xl shadow-warm-xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Expense</span>
          </button>
        </div>
      </div>

      {/* Category Totals Pill Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
        <div className="p-4 rounded-2xl bg-sand-50/70 border border-sand-200/80">
          <span className="text-[10px] font-bold uppercase text-sand-400 flex items-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5 text-forest-700" />
            Food & Treats
          </span>
          <span className="text-base font-black text-sand-900 mt-1 block">
            {formatINR(totalsByCategory.food)}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-sand-50/70 border border-sand-200/80">
          <span className="text-[10px] font-bold uppercase text-sand-400 flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5 text-terracotta-600" />
            Veterinary & Meds
          </span>
          <span className="text-base font-black text-sand-900 mt-1 block">
            {formatINR(totalsByCategory.vet)}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-sand-50/70 border border-sand-200/80">
          <span className="text-[10px] font-bold uppercase text-sand-400 flex items-center gap-1.5">
            <Scissors className="w-3.5 h-3.5 text-honey-600" />
            Spa & Grooming
          </span>
          <span className="text-base font-black text-sand-900 mt-1 block">
            {formatINR(totalsByCategory.grooming)}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-sand-50/70 border border-sand-200/80">
          <span className="text-[10px] font-bold uppercase text-sand-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sand-600" />
            Toys & Gear
          </span>
          <span className="text-base font-black text-sand-900 mt-1 block">
            {formatINR(totalsByCategory.accessories)}
          </span>
        </div>
      </div>

      {/* RECHARTS STACKED BAR GRAPH */}
      <div className="h-72 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={expenses} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F4EFEA" vertical={false} />
            <XAxis dataKey="month" stroke="#8E7965" fontSize={11} tickLine={false} />
            <YAxis
              stroke="#8E7965"
              fontSize={11}
              tickLine={false}
              tickFormatter={(v) => `₹${v}`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const total = payload.reduce((sum, item) => sum + item.value, 0);
                  return (
                    <div className="bg-sand-900 text-white p-3.5 rounded-2xl shadow-warm-lg text-xs space-y-1.5 border border-sand-700">
                      <p className="font-bold text-honey-300">{label} Expenditures</p>
                      {payload.map((entry, idx) => (
                        <div key={idx} className="flex justify-between gap-4 text-[11px]">
                          <span style={{ color: entry.color }}>{entry.name}:</span>
                          <span className="font-mono font-bold text-white">{formatINR(entry.value)}</span>
                        </div>
                      ))}
                      <div className="pt-1.5 border-t border-sand-700 flex justify-between font-black text-sm">
                        <span>Total:</span>
                        <span className="text-forest-300">{formatINR(total)}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
              iconType="circle"
            />
            <Bar dataKey="food" name="Food & Treats" stackId="a" fill="#1E5E3E" radius={[0, 0, 0, 0]} />
            <Bar dataKey="vet" name="Veterinary & Pharmacy" stackId="a" fill="#C75D3B" radius={[0, 0, 0, 0]} />
            <Bar dataKey="grooming" name="Spa & Grooming" stackId="a" fill="#C8992A" radius={[0, 0, 0, 0]} />
            <Bar dataKey="accessories" name="Toys & Gear" stackId="a" fill="#BAA795" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <AddExpenseModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};
