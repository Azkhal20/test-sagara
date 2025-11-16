export const summaryCards = [
  { title: "Total Users", value: "1,234", change: "+12%" },
  { title: "Total Transactions", value: "456", change: "+8%" },
  { title: "Revenue", value: "$12,345", change: "+23%" },
  { title: "Active Sessions", value: "89", change: "-5%" },
];

export const users = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", createdAt: "2025-01-15" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", createdAt: "2025-02-20" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Moderator", createdAt: "2025-03-10" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", role: "User", createdAt: "2025-04-05" },

  ...Array.from({ length: 20 }, (_, i) => ({
    id: i + 5,
    name: `User ${i + 5}`,
    email: `user${i + 5}@example.com`,
    role: ["User", "Admin", "Moderator"][Math.floor(Math.random() * 3)],
    createdAt: `2025-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
  })),
];

export const chartData = [
  { name: "Jan", revenue: 4000, users: 240 },
  { name: "Feb", revenue: 3000, users: 198 },
  { name: "Mar", revenue: 5000, users: 300 },
  { name: "Apr", revenue: 4500, users: 280 },
  { name: "May", revenue: 6000, users: 390 },
  { name: "Jun", revenue: 5500, users: 350 },
];