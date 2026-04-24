import { useState } from "react";
import { Plus, CheckCircle, Clock, AlertCircle, Calendar } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import type { Bill } from "../App";

interface BillsProps {
  bills: Bill[];
  onAddBill: (bill: Omit<Bill, "id">) => void;
  onUpdateStatus: (id: string, status: "paid" | "pending" | "overdue") => void;
}

export default function Bills({ bills, onAddBill, onUpdateStatus }: BillsProps) {
  const [showForm, setShowForm] = useState(false);
  const [newBill, setNewBill] = useState({
    name: "",
    amount: 0,
    dueDate: "",
    category: "",
    status: "pending" as "pending",
    recurring: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddBill(newBill);
    setNewBill({
      name: "",
      amount: 0,
      dueDate: "",
      category: "",
      status: "pending",
      recurring: false,
    });
    setShowForm(false);
  };

  const categories = [
    "Housing",
    "Utilities",
    "Entertainment",
    "Insurance",
    "Health",
    "Transportation",
    "Education",
    "Other",
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case "pending":
        return <Clock className="w-5 h-5 text-amber-500" />;
      case "overdue":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-emerald-50 border-emerald-200";
      case "pending":
        return "bg-amber-50 border-amber-200";
      case "overdue":
        return "bg-red-50 border-red-200";
      default:
        return "bg-slate-50 border-slate-200";
    }
  };

  const totalBills = bills.reduce((sum, b) => sum + b.amount, 0);
  const paidBills = bills.filter((b) => b.status === "paid").reduce((sum, b) => sum + b.amount, 0);
  const remainingBills = totalBills - paidBills;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Total Bills</p>
            <p className="text-2xl font-bold text-slate-800">
              ${totalBills.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Paid</p>
            <p className="text-2xl font-bold text-emerald-600">
              ${paidBills.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <p className="text-sm text-slate-500">Remaining</p>
            <p className="text-2xl font-bold text-amber-600">
              ${remainingBills.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-800">All Bills</h2>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Bill
        </Button>
      </div>

      {showForm && (
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Add New Bill</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="billName">Bill Name</Label>
                  <Input
                    id="billName"
                    value={newBill.name}
                    onChange={(e) => setNewBill({ ...newBill, name: e.target.value })}
                    placeholder="e.g., Electric Bill"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={newBill.amount || ""}
                    onChange={(e) =>
                      setNewBill({ ...newBill, amount: parseFloat(e.target.value) || 0 })
                    }
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newBill.dueDate}
                    onChange={(e) => setNewBill({ ...newBill, dueDate: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={newBill.category}
                    onChange={(e) => setNewBill({ ...newBill, category: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="recurring"
                  checked={newBill.recurring}
                  onChange={(e) => setNewBill({ ...newBill, recurring: e.target.checked })}
                  className="w-4 h-4 text-emerald-500 rounded focus:ring-emerald-500"
                />
                <Label htmlFor="recurring" className="cursor-pointer">
                  This is a recurring bill
                </Label>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600">
                  Add Bill
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {bills.map((bill) => (
          <Card key={bill.id} className={`border-0 shadow-sm ${getStatusColor(bill.status)}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {getStatusIcon(bill.status)}
                  <div>
                    <p className="font-medium text-slate-800">{bill.name}</p>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar className="w-4 h-4" />
                      <span>Due: {bill.dueDate}</span>
                      {bill.recurring && (
                        <span className="px-2 py-0.5 bg-slate-200 rounded-full text-xs">
                          Recurring
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-xl font-bold text-slate-800">
                    ${bill.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                  {bill.status !== "paid" && (
                    <Button
                      size="sm"
                      onClick={() => onUpdateStatus(bill.id, "paid")}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    >
                      Mark Paid
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {bills.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-slate-200">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">No bills tracked yet</p>
          <p className="text-sm text-slate-400 mt-1">Add your first bill to stay on top of payments</p>
        </div>
      )}
    </div>
  );
}