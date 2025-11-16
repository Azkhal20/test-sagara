// src/pages/DashboardPage.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { summaryCards, users, chartData } from "@/data/mockData";
import UserTable from "@/components/UserTable";  // ← Pastikan path benar

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <Card key={card.title} className="border-0 shadow-lg ring-1 ring-gray-200 hover:shadow-xl transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-gray-600">{card.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{card.value}</div>
              <p className={`text-xs ${card.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
                {card.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="border-0 shadow-lg ring-1 ring-gray-200">
        <CardHeader>
          <CardTitle className="text-lg md:text-2xl font-bold">Revenue & User Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#f59e0b" name="Revenue ($)" />
              <Line yAxisId="right" type="monotone" dataKey="users" stroke="#10b981" name="Users" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* FULL User Table with ALL FEATURES */}
      <Card className="border-0 shadow-lg ring-1 ring-gray-200">
        <CardHeader>
          <CardTitle className="text-lg md:text-2xl font-bold">User Management</CardTitle>
        </CardHeader>
        <CardContent>
          {/* showAll={true} → aktifkan search, filter, sort, pagination */}
          <UserTable users={users} title="" showAll={true} />
        </CardContent>
      </Card>
    </div>
  );
}