import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import type { Account, Bill, Transaction } from "../App";

interface DashboardProps {
  accounts: Account[];
  bills: Bill[];
  transactions: Transaction[];
}

export default function Dashboard({ accounts, bills, transactions }: DashboardProps) {
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const pendingBills = bills.filter((b) => b.status === "pending").length;
  const overdueBills = bills.filter((b) => b.status === "overdue").length;

  const stats = [
    {
      title: "Total Balance",
      value: `$${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Monthly Income",
      value: `$${totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Monthly Expenses",
      value: `$${totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: TrendingDown,
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      title: "Pending Bills",
      value: pendingBills.toString(),
      icon: Clock,
      color: "text-amber-500",
      bgColor: "bg-amber-50",
    },
  ];

  const recentTransactions = transactions.slice(0, 5);
  const upcomingBills = bills.filter((b) => b.status !== "paid").slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Alerts */}
      {overdueBills > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-700 font-medium">
            You have {overdueBills} overdue bill{overdueBills > 1 ? "s" : ""} that need attention
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "income" ? "bg-emerald-100" : "bg-red-100"
                      }`}
                    >
                      {transaction.type === "income" ? (
                        <TrendingUp className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{transaction.description}</p>
                      <p className="text-sm text-slate-500">{transaction.category}</p>
                    </div>
                  </div>
                  <p
                    className={`font-semibold ${
                      transaction.type === "income" ? "text-emerald-500" : "text-red-500"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}$
                    {transaction.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Bills */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Bills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingBills.map((bill) => (
                <div
                  key={bill.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        bill.status === "overdue"
                          ? "bg-red-100"
                          : bill.status === "pending"
                          ? "bg-amber-100"
                          : "bg-emerald-100"
                      }`}
                    >
                      {bill.status === "overdue" ? (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      ) : bill.status === "pending" ? (
                        <Clock className="w-5 h-5 text-amber-500" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{bill.name}</p>
                      <p className="text-sm text-slate-500">Due: {bill.dueDate}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-slate-800">
                    ${bill.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accounts Overview */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Accounts Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="p-4 bg-slate-50 rounded-xl border-l-4"
                style={{
                  borderLeftColor: account.color.replace("bg-", "").includes("blue")
                    ? "#3b82f6"
                    : account.color.includes("green")
                    ? "#22c55e"
                    : account.color.includes("purple")
                    ? "#a855f7"
                    : "#f97316",
                }}
              >
                <p className="text-sm text-slate-500">{account.institution}</p>
                <p className="font-medium text-slate-800">{account.name}</p>
                <p
                  className={`text-xl font-bold mt-2 ${
                    account.balance >= 0 ? "text-slate-800" : "text-red-500"
                  }`}
                >
                  ${Math.abs(account.balance).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  {account.balance < 0 && " (owed)"}
                </p>
                <span className="inline-block mt-2 px-2 py-1 bg-white rounded-md text-xs font-medium text-slate-600 capitalize">
                  {account.type}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}