import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { skillsData } from '../data/portfolioData';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  RadarController,
} from 'chart.js';

// Register ChartJS elements
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  RadarController
);

export const SkillProgress = () => {
  const { theme } = useTheme();
  const metrics = skillsData.coreMetrics;

  // Chart configuration based on theme
  const chartData = useMemo(() => {
    return {
      labels: metrics.map(m => m.name),
      datasets: [
        {
          label: 'Skill Proficiency (%)',
          data: metrics.map(m => m.value),
          backgroundColor: theme === 'dark' 
            ? 'rgba(6, 182, 212, 0.2)' // Cyan with opacity
            : 'rgba(99, 102, 241, 0.15)', // Indigo with opacity
          borderColor: theme === 'dark' ? '#06B6D4' : '#6366F1',
          borderWidth: 2,
          pointBackgroundColor: theme === 'dark' ? '#22D3EE' : '#4F46E5',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: theme === 'dark' ? '#06B6D4' : '#6366F1',
          pointRadius: 4,
        }
      ]
    };
  }, [theme, metrics]);

  const chartOptions = useMemo(() => {
    const isDark = theme === 'dark';
    const textColor = isDark ? '#E2E8F0' : '#475569';
    const gridColor = isDark ? 'rgba(51, 65, 85, 0.5)' : 'rgba(226, 232, 240, 0.8)';
    const angleLineColor = isDark ? 'rgba(71, 85, 105, 0.4)' : 'rgba(203, 213, 225, 0.6)';

    return {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: {
            color: gridColor
          },
          angleLines: {
            color: angleLineColor
          },
          pointLabels: {
            color: textColor,
            font: {
              family: 'Plus Jakarta Sans',
              size: 11,
              weight: '600'
            }
          },
          ticks: {
            backdropColor: 'transparent',
            color: textColor,
            font: {
              size: 9
            },
            stepSize: 20,
            max: 100,
            min: 0,
            showLabelBackdrop: false
          },
          suggestedMin: 0,
          suggestedMax: 100
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
          titleColor: isDark ? '#FFFFFF' : '#1F2937',
          bodyColor: isDark ? '#D1D5DB' : '#4B5563',
          borderColor: isDark ? '#374151' : '#E5E7EB',
          borderWidth: 1,
          titleFont: { family: 'Plus Jakarta Sans', weight: 'bold' },
          bodyFont: { family: 'Inter' },
          callbacks: {
            label: function(context) {
              return ` ${context.dataset.label}: ${context.raw}%`;
            }
          }
        }
      }
    };
  }, [theme]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      {/* Skill list with progress bars */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-500 mr-2.5"></span>
          Core Expertise
        </h3>
        
        <div className="space-y-4">
          {metrics.map((skill, index) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
                <span className="font-bold text-cyan-600 dark:text-cyan-400">{skill.value}%</span>
              </div>
              
              {/* Progress Bar Container */}
              <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: index * 0.08, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r"
                  style={{ 
                    backgroundImage: `linear-gradient(to right, ${skill.color}, #6366F1)` 
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Radar Chart Container */}
      <div className="flex flex-col items-center justify-center p-4 rounded-2xl glass-card h-[380px] lg:h-[420px] shadow-sm relative">
        <div className="absolute top-4 left-5">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Skills Radar
          </span>
        </div>
        
        <div className="w-full h-full pt-6">
          <Radar data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};
