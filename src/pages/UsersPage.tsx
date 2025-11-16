import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { users } from "@/data/mockData";
import UserTable from "@/components/UserTable";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg ring-1 ring-gray-200">
        <CardHeader>
          <CardTitle className="text-lg md:text-2xl font-bold">User Management</CardTitle>
        </CardHeader>
        <CardContent>
          <UserTable users={users} title="" showAll={true} />
        </CardContent>
      </Card>
    </div>
  );
}