
import React, { useState } from 'react';
import { Button } from './Button';

export const RateCalculator: React.FC = () => {
  const [values, setValues] = useState({
    annualExpenses: 20000,
    desiredSalary: 60000,
    taxRate: 25,
    billableHoursPerWeek: 25,
    weeksPerYear: 48,
  });
  
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const totalNeededPreTax = (values.annualExpenses + values.desiredSalary);
  const totalNeededAfterTax = totalNeededPreTax / (1 - values.taxRate / 100);
  const totalBillableHours = values.billableHoursPerWeek * values.weeksPerYear;
  const hourlyRate = totalBillableHours > 0 ? totalNeededAfterTax / totalBillableHours : 0;

  return (
    <div className={`${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} p-6 rounded-2xl border shadow-lg max-w-md w-full hover-lift`}>
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <span className="p-1.5 bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 rounded-md">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </span>
        <span className={`text-lg font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Rate Calculator</span>
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className={`block text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} uppercase mb-1`}>Annual Expenses ($)</label>
          <input 
            type="number" 
            name="annualExpenses" 
            value={values.annualExpenses} 
            onChange={handleChange}
            className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-white border-slate-200'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover-lift`}
          />
        </div>
        <div>
          <label className={`block text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} uppercase mb-1`}>Desired Net Salary ($)</label>
          <input 
            type="number" 
            name="desiredSalary" 
            value={values.desiredSalary} 
            onChange={handleChange}
            className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-white border-slate-200'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover-lift`}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} uppercase mb-1`}>Tax Rate (%)</label>
            <input 
              type="number" 
              name="taxRate" 
              value={values.taxRate} 
              onChange={handleChange}
              className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-white border-slate-200'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover-lift`}
            />
          </div>
          <div>
            <label className={`block text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} uppercase mb-1`}>Billable hrs/wk</label>
            <input 
              type="number" 
              name="billableHoursPerWeek" 
              value={values.billableHoursPerWeek} 
              onChange={handleChange}
              className={`w-full px-3 py-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-white border-slate-200'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover-lift`}
            />
          </div>
        </div>
      </div>

      <div className={`mt-8 p-4 ${isDarkMode ? 'bg-gradient-to-br from-slate-700 to-slate-600 border-slate-600' : 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100'} rounded-2xl text-center border shadow-md`}>
        <p className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-slate-300' : 'text-indigo-600'}`}>Recommended Hourly Rate</p>
        <p className={`text-3xl font-bold ${isDarkMode ? 'text-slate-100' : 'gradient-text'}`}>${hourlyRate.toFixed(2)}</p>
      </div>
    </div>
  );
};
