import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  Target,
  Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function Dashboard() {
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await fetch('/api/analytics/summary');
      return response.json();
    }
  });

  const { data: recentLeads } = useQuery({
    queryKey: ['recentLeads'],
    queryFn: async () => {
      const response = await fetch('/api/leads?limit=5');
      return response.json();
    }
  });

  const stats = [
    { 
      title: 'Total Leads', 
      value: dashboardData?.totalLeads || 0, 
      icon: Users, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    { 
      title: 'Conversion Rate', 
      value: `${dashboardData?.conversionRate || 0}%`, 
      icon: TrendingUp, 
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    { 
      title: 'Revenue', 
      value: `$${dashboardData?.revenue || 0}`, 
      icon: DollarSign, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    { 
      title: 'Active Campaigns', 
      value: dashboardData?.activeCampaigns || 0, 
      icon: Target, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const chartData = [
    { name: 'Mon', leads: dashboardData?.weeklyLeads?.mon || 0 },
    { name: 'Tue', leads: dashboardData?.weeklyLeads?.tue || 0 },
    { name: 'Wed', leads: dashboardData?.weeklyLeads?.wed || 0 },
    { name: 'Thu', leads: dashboardData?.weeklyLeads?.thu || 0 },
    { name: 'Fri', leads: dashboardData?.weeklyLeads?.fri || 0 },
    { name: 'Sat', leads: dashboardData?.weeklyLeads?.sat || 0 },
    { name: 'Sun', leads: dashboardData?.weeklyLeads?.sun || 0 }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Leads Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Leads</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="leads" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Leads</h2>
            <div className="space-y-3">
              {recentLeads?.leads?.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                      <p className="text-xs text-gray-500">{lead.email}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
