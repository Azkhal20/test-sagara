import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6000 },
  { month: "Jun", revenue: 5500 },
];

const roleDistribution = [
  { name: "Admin", value: 12, color: "#8b5cf6" },
  { name: "Moderator", value: 28, color: "#3b82f6" },
  { name: "User", value: 160, color: "#10b981" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Bar Chart */}
        <Card className="border-0 shadow-lg ring-1 ring-gray-200">
          <CardHeader>
            <CardTitle className="text-lg md:text-2xl font-bold flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              Monthly Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Role Distribution Pie */}
        <Card className="border-0 shadow-lg ring-1 ring-gray-200">
          <CardHeader>
            <CardTitle className="text-lg md:text-2xl font-bold flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              User Role Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg ring-1 ring-gray-200 text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-amber-600">87%</div>
            <p className="text-sm text-gray-600 mt-1">Project Completion Rate</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg ring-1 ring-gray-200 text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-green-600">+23%</div>
            <p className="text-sm text-gray-600 mt-1">Revenue Growth</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg ring-1 ring-gray-200 text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-blue-600">1,234</div>
            <p className="text-sm text-gray-600 mt-1">Total Active Users</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}