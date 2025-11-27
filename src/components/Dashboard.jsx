import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, DollarSign, Target, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('Bu yil');

  // Jamg'arma statistikasi uchun ma'lumotlar
  const savingsData = [
    { name: 'Yanvar', dollar: 850, euro: 720 },
    { name: 'Fevral', dollar: 920, euro: 780 },
    { name: 'Mart', dollar: 780, euro: 650 },
    { name: 'Aprel', dollar: 1050, euro: 890 },
    { name: 'May', dollar: 980, euro: 820 },
    { name: 'Iyun', dollar: 1100, euro: 950 }
  ];

  // Investitsiya tuzilmasi
  const investmentData = [
    { name: 'Aksiyalar', value: 75, amount: 45000 },
    { name: 'Obligatsiyalar', value: 35, amount: 21000 },
    { name: 'Kriptovalyuta', value: 60, amount: 36000 },
    { name: 'Qimmatbaho metallar', value: 25, amount: 15000 },
    { name: 'Ko\'chmas mulk', value: 85, amount: 51000 },
    { name: 'ETF fondlar', value: 95, amount: 57000 }
  ];

  // Daromad dinamikasi
  const incomeData = [
    { category: 'Aksiyalar', value: 35, amount: 45000 },
    { category: 'O\'zaro fondlar', value: 25, amount: 32000 },
    { category: 'Obligatsiyalar', value: 40, amount: 52000 }
  ];

  // Yillik pul oqimi
  const cashFlowData = [
    { name: 'Q1', kirim: 25000, chiqim: 18000 },
    { name: 'Q2', kirim: 32000, chiqim: 22000 },
    { name: 'Q3', kirim: 28000, chiqim: 19000 },
    { name: 'Q4', kirim: 38000, chiqim: 25000 }
  ];

  // Umumiy ko'rsatkichlar
  const overviewData = [
    { month: '1/12', aksiya: 8500, obligatsiya: 12000, fond: 9500 },
    { month: '2/12', aksiya: 7200, obligatsiya: 11000, fond: 10200 },
    { month: '3/12', aksiya: 13500, obligatsiya: 8000, fond: 11500 },
    { month: '4/12', aksiya: 6500, obligatsiya: 18000, fond: 9800 },
    { month: '5/12', aksiya: 11000, obligatsiya: 15000, fond: 10500 },
    { month: '6/12', aksiya: 9500, obligatsiya: 13000, fond: 11200 },
    { month: '7/12', aksiya: 12000, obligatsiya: 11500, fond: 13000 },
    { month: '8/12', aksiya: 7800, obligatsiya: 14500, fond: 8900 },
    { month: '9/12', aksiya: 14500, obligatsiya: 12800, fond: 10800 },
    { month: '10/12', aksiya: 8900, obligatsiya: 16200, fond: 9500 }
  ];

  // Oylik pul tuzilmasi
  const moneyStructureData = [
    { month: 'YAN', income: 35000, expense: 28000 },
    { month: 'FEV', income: 28000, expense: 22000 },
    { month: 'MAR', income: 42000, expense: 31000 },
    { month: 'APR', income: 38000, expense: 29000 },
    { month: 'MAY', income: 45000, expense: 35000 }
  ];

  const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'];

  const StatCard = ({ title, value, change, icon: Icon, trend }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
        <div className={`flex items-center ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span className="text-sm font-semibold ml-1">{change}%</span>
        </div>
      </div>
      <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-20 bg-blue-600 shadow-xl flex flex-col items-center py-8 space-y-8">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
          <DollarSign className="w-7 h-7 text-blue-600" />
        </div>
        <div className="flex-1 flex flex-col space-y-6">
          <button className="p-3 bg-blue-500 rounded-lg hover:bg-blue-700 transition-colors">
            <Activity className="w-6 h-6 text-white" />
          </button>
          <button className="p-3 hover:bg-blue-700 rounded-lg transition-colors">
            <Target className="w-6 h-6 text-white" />
          </button>
          <button className="p-3 hover:bg-blue-700 rounded-lg transition-colors">
            <TrendingUp className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-20 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">DASHBOARD</h1>
          <p className="text-gray-600">Moliyaviy ko'rsatkichlar va hisobotlar</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Jami balans"
            value="$129,500"
            change="12.5"
            icon={DollarSign}
            trend="up"
          />
          <StatCard
            title="Investitsiyalar"
            value="$225,000"
            change="8.3"
            icon={TrendingUp}
            trend="up"
          />
          <StatCard
            title="Oylik daromad"
            value="$45,200"
            change="3.2"
            icon={Activity}
            trend="down"
          />
          <StatCard
            title="Portfolio qiymati"
            value="$158,400"
            change="15.7"
            icon={Target}
            trend="up"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Savings Statistics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Jamg'arma statistikasi</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="dollar" fill="#3B82F6" name="Dollar" radius={[8, 8, 0, 0]} />
                <Bar dataKey="euro" fill="#8B5CF6" name="Euro" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Investment Structure */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Investitsiya tuzilmasi</h2>
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Bu yil</option>
                <option>O'tgan yil</option>
                <option>So'nggi 6 oy</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={investmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#6B7280" angle={-15} textAnchor="end" height={80} />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value) => `${value}%`}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {investmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Income Dynamics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Daromad dinamikasi</h2>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={incomeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {incomeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name, props) => [`$${props.payload.amount.toLocaleString()}`, props.payload.category]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              {incomeData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-sm text-gray-600">{item.category}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Annual Cash Flows */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Yillik pul oqimi</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Area type="monotone" dataKey="kirim" stackId="1" stroke="#10B981" fill="#10B981" name="Kirim" />
                <Area type="monotone" dataKey="chiqim" stackId="2" stroke="#EF4444" fill="#EF4444" name="Chiqim" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Overview */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Umumiy ko'rsatkichlar</h2>
              <span className="text-sm text-gray-500">Bu oy</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={overviewData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Line type="monotone" dataKey="aksiya" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} name="Aksiyalar" />
                <Line type="monotone" dataKey="obligatsiya" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} name="Obligatsiyalar" />
                <Line type="monotone" dataKey="fond" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} name="Fondlar" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Money Structure */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Oylik pul tuzilmasi</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={moneyStructureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="income" fill="#3B82F6" name="Daromad" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expense" fill="#8B5CF6" name="Xarajat" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}