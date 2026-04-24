import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../components/ui/button";
import Dashboard from "../components/Dashboard";
import Accounts from "../components/Accounts";
import Bills from "../components/Bills";
import ReceiptScanner from "../components/ReceiptScanner";
import Transactions from "../components/Transactions";
import Sidebar from "../components/Sidebar";

export type Account = {
  id: string;
  name: string;
  type: "bank" | "credit" | "debit";
  balance: number;
  institution: string;
  color: string;
};

export type Bill = {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
  status: "paid" | "pending" | "overdue";
  recurring: boolean;
};

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  accountId: string;
  type: "income" | "expense";
};

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [accounts, setAccounts] = useState<Account[]>([
    { id: "1", name: "Checking Account", type: "bank", balance: 4523.67, institution: "Chase Bank", color: "bg-blue-500" },
    { id: "2", name: "Savings Account", type: "bank", balance: 12890.45, institution: "Chase Bank", color: "bg-green-500" },
    { id: "3", name: "Platinum Card", type: "credit", balance: -2340.0, institution: "American Express", color: "bg-purple-500" },
    { id: "4", name: "Everyday Debit", type: "debit", balance: 890.32, institution: "Bank of America", color: "bg-orange-500" },
  ]);

  const [bills, setBills] = useState<Bill[]>([
    { id: "1", name: "Rent", amount: 1500, dueDate: "2024-01-15", category: "Housing", status: "pending", recurring: true },
    { id: "2", name: "Electricity", amount: 120, dueDate: "2024-01-20", category: "Utilities", status: "pending", recurring: true },
    { id: "3", name: "Netflix", amount: 15.99, dueDate: "2024-01-10", category: "Entertainment", status: "paid", recurring: true },
    { id: "4", name: "Car Insurance", amount: 180, dueDate: "2024-01-05", category: "Insurance", status: "overdue", recurring: true },
    { id: "5", name: "Gym Membership", amount: 45, dueDate: "2024-01-25", category: "Health", status: "pending", recurring: true },
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "1", description: "Grocery Store", amount: 156.78, date: "2024-01-08", category: "Groceries", accountId: "1", type: "expense" },
    { id: "2", description: "Salary Deposit", amount: 4500, date: "2024-01-01", category: "Income", accountId: "1", type: "income" },
    { id: "3", description: "Gas Station", amount: 45.50, date: "2024-01-07", category: "Transportation", accountId: "4", type: "expense" },
    { id: "4", description: "Restaurant", amount: 67.90, date: "2024-01-06", category: "Dining", accountId: "3", type: "expense" },
    { id: "5", description: "Online Shopping", amount: 89.99, date: "2024-01-05", category: "Shopping", accountId: "3", type: "expense" },
  ]);

  const addAccount = (account: Omit<Account, "id">) => {
    const newAccount = { ...account, id: Date.now().toString() };
    setAccounts([...accounts, newAccount]);
  };

  const removeAccount = (id: string) => {
    setAccounts(accounts.filter((a) => a.id !== id));
  };

  const addBill = (bill: Omit<Bill, "id">) => {
    const newBill = { ...bill, id: Date.now().toString() };
    setBills([...bills, newBill]);
  };

  const updateBillStatus = (id: string, status: "paid" | "pending" | "overdue") => {
    setBills(bills.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = { ...transaction, id: Date.now().toString() };
    setTransactions([...transactions, newTransaction]);
    
    // Update account balance
    setAccounts(accounts.map((a) => {
      if (a.id === transaction.accountId) {
        const adjustment = transaction.type === "income" ? transaction.amount : -transaction.amount;
        return { ...a, balance: a.balance + adjustment };
      }
      return a;
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard accounts={accounts} bills={bills} transactions={transactions} />;
      case "accounts":
        return <Accounts accounts={accounts} onAddAccount={addAccount} onRemoveAccount={removeAccount} />;
      case "bills":
        return <Bills bills={bills} onAddBill={addBill} onUpdateStatus={updateBillStatus} />;
      case "receipts":
        return <ReceiptScanner onAddTransaction={addTransaction} accounts={accounts} />;
      case "transactions":
        return <Transactions transactions={transactions} accounts={accounts} />;
      default:
        return <Dashboard accounts={accounts} bills={bills} transactions={transactions} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-40 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 lg:p-8">
          <header className="mb-8 pt-12 lg:pt-0">
            <h1 className="text-3xl font-bold text-slate-800">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p className="text-slate-500 mt-1">Manage your finances with ease</p>
          </header>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;