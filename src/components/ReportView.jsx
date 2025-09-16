import React from 'react';
import { SectionTitle } from './SectionTitle';
import { Subtitle } from './Subtitle';
import BarChart from './BarChart';
import DonutChart from './DonutChart';
import LineChart from './LineChart';

const ReportView = ({ report, onBack }) => {
  // Sample data for different report types
  const getSampleData = (reportTitle) => {
    const baseData = {
      'Microsoft 365 Copilot adoption': {
        overview: {
          totalUsers: 2847,
          activeUsers: 1923,
          adoptionRate: 67.5,
          weeklyGrowth: 12.3
        },
        usageData: [
          { x: 'Jan', y: 45, label: 'January: 45%' },
          { x: 'Feb', y: 52, label: 'February: 52%' },
          { x: 'Mar', y: 48, label: 'March: 48%' },
          { x: 'Apr', y: 61, label: 'April: 61%' },
          { x: 'May', y: 58, label: 'May: 58%' },
          { x: 'Jun', y: 67, label: 'June: 67%' }
        ],
        applicationUsage: [
          { label: 'Word', value: 85, max: 100, color: '#0078d4', bgColor: '#e6f3ff', valueLabel: '85%' },
          { label: 'Excel', value: 72, max: 100, color: '#107c10', bgColor: '#e6ffe6', valueLabel: '72%' },
          { label: 'PowerPoint', value: 68, max: 100, color: '#d83b01', bgColor: '#ffe6e6', valueLabel: '68%' },
          { label: 'Outlook', value: 91, max: 100, color: '#8764b8', bgColor: '#f0e6ff', valueLabel: '91%' },
          { label: 'Teams', value: 78, max: 100, color: '#5c2d91', bgColor: '#efe6ff', valueLabel: '78%' }
        ]
      },
      'Copilot adoption in Kirk\'s Org': {
        overview: {
          totalUsers: 156,
          activeUsers: 134,
          adoptionRate: 85.9,
          weeklyGrowth: 8.7
        },
        usageData: [
          { x: 'Week 1', y: 23, label: 'Week 1: 23%' },
          { x: 'Week 2', y: 41, label: 'Week 2: 41%' },
          { x: 'Week 3', y: 58, label: 'Week 3: 58%' },
          { x: 'Week 4', y: 69, label: 'Week 4: 69%' },
          { x: 'Week 5', y: 78, label: 'Week 5: 78%' },
          { x: 'Week 6', y: 86, label: 'Week 6: 86%' }
        ],
        applicationUsage: [
          { label: 'VS Code', value: 92, max: 100, color: '#007acc', bgColor: '#e6f7ff', valueLabel: '92%' },
          { label: 'GitHub', value: 88, max: 100, color: '#333', bgColor: '#f0f0f0', valueLabel: '88%' },
          { label: 'IntelliJ', value: 65, max: 100, color: '#ff6b35', bgColor: '#fff0e6', valueLabel: '65%' },
          { label: 'PyCharm', value: 71, max: 100, color: '#3776ab', bgColor: '#e6f2ff', valueLabel: '71%' }
        ]
      }
    };

    return baseData[reportTitle] || baseData['Microsoft 365 Copilot adoption'];
  };

  const data = getSampleData(report.title);

  const MetricCard = ({ title, value, subtitle, icon, trend }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-semibold text-gray-900 mb-1">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
        {icon && (
          <div className="ml-4 p-3 bg-gradient-to-tr from-blue-50 to-indigo-100 rounded-lg">
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          <span className={`flex items-center text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? (
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            ) : (
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              </svg>
            )}
            {Math.abs(trend)}% vs last week
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Reports
        </button>
        
        <div className="flex items-start gap-4 mb-6">
          {report.icon && (
            <div className="p-3 bg-gradient-to-tr from-indigo-100 to-indigo-200 rounded-xl">
              {report.icon}
            </div>
          )}
          <div className="flex-1">
            <SectionTitle>{report.title}</SectionTitle>
            <Subtitle>{report.description}</Subtitle>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <span>By {report.author}</span>
              <span>•</span>
              <span>Updated {report.updated}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Users"
          value={data.overview.totalUsers.toLocaleString()}
          icon={
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          }
        />
        <MetricCard
          title="Active Users"
          value={data.overview.activeUsers.toLocaleString()}
          subtitle={`${data.overview.adoptionRate}% adoption rate`}
          trend={data.overview.weeklyGrowth}
          icon={
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <MetricCard
          title="Adoption Rate"
          value={`${data.overview.adoptionRate}%`}
          icon={
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <MetricCard
          title="Weekly Growth"
          value={`+${data.overview.weeklyGrowth}%`}
          trend={data.overview.weeklyGrowth}
          icon={
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4" />
            </svg>
          }
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Usage Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Usage Trend</h3>
          <p className="text-sm text-gray-600 mb-6">Adoption rate over time</p>
          <div className="flex justify-center">
            <LineChart
              data={data.usageData}
              width={450}
              height={250}
              color="#0078D4"
              fillColor="rgba(0, 120, 212, 0.1)"
              className="w-full"
            />
          </div>
        </div>

        {/* Adoption Overview */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Adoption Overview</h3>
          <p className="text-sm text-gray-600 mb-6">Current adoption status</p>
          <div className="flex items-center justify-center">
            <DonutChart
              percent={data.overview.adoptionRate}
              size={200}
              strokeWidth={16}
              color="#0078D4"
              bgColor="#E5E7EB"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{data.overview.adoptionRate}%</div>
                <div className="text-sm text-gray-600">Adopted</div>
              </div>
            </DonutChart>
          </div>
        </div>
      </div>

      {/* Application Usage */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Application Usage</h3>
        <p className="text-sm text-gray-600 mb-6">Usage breakdown by application</p>
        <BarChart data={data.applicationUsage} height={20} className="max-w-2xl" />
      </div>
    </div>
  );
};

export default ReportView;