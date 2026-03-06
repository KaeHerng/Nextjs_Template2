import MainLayout from "@/components/MainLayout";
import AnimatedContainer from "@/components/AnimatedContainer";
import DashboardWidgets from "./components/DashboardWidgets";

// Server component 可以安全 fetch 数据
async function getDashboardData() {
  // TODO: replace with real API
  return {
    items: [
      { id: 1, title: "Users", summary: "1,024", details: "Total registered users" },
      { id: 2, title: "Orders", summary: "256", details: "Orders processed this month" },
      { id: 3, title: "Revenue", summary: "$12,345", details: "Total revenue generated" },
    ],
    recentOrders: [
      { id: 1, customer: "Alice", total: "$120", status: "Shipped" },
      { id: 2, customer: "Bob", total: "$80", status: "Pending" },
      { id: 3, customer: "Charlie", total: "$200", status: "Delivered" },
    ],
  };
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <MainLayout>
      <AnimatedContainer>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
          Dashboard
        </h2>
        <DashboardWidgets data={data} />
      </AnimatedContainer>
    </MainLayout>
  );
}
