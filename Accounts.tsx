import { useState } from "react";
import { Plus, Trash2, CreditCard, Building, Wallet } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import type { Account } from "../App";

interface AccountsProps {
  accounts: Account[];
  onAddAccount: (account: Omit<Account, "id">) => void;
  onRemoveAccount: (id: string) => void;
}

export default function Accounts({ accounts, onAddAccount, onRemoveAccount }: AccountsProps) {
  const [showForm, setShowForm] = useState(false);
  const [newAccount, setNewAccount] = useState({
    name: "",
    type: "bank" as "bank" | "credit" | "debit",
    balance: 0,
    institution: "",
    color: "bg-blue-500",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAccount(newAccount);
    setNewAccount({
      name: "",
      type: "bank",
      balance: 0,
      institution: "",
      color: "bg-blue-500",
    });
    setShowForm(false);
  };

  const getAccountIcon = (type: string) => {
    switch (type) {
      case "bank":
        return Building;
      case "credit":
        return CreditCard;
      case "debit":
        return Wallet;
      default:
        return Building;
    }
  };

  const colorOptions = [
    { value: "bg-blue-500", label: "Blue" },
    { value: "bg-green-500", label: "Green" },
    { value: "bg-purple-500", label: "Purple" },
    { value: "bg-orange-500", label: "Orange" },
    { value: "bg-red-500", label: "Red" },
    { value: "bg-teal-500", label: "Teal" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Connected Accounts</h2>
          <p className="text-slate-500 text-sm">Manage your bank accounts, credit cards, and debit cards</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Account
        </Button>
      </div>

      {showForm && (
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Connect New Account</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Account Name</Label>
                  <Input
                    id="name"
                    value={newAccount.name}
                    onChange={(e) => setNewAccount({ ...newAccount, name: e.target.value })}
                    placeholder="e.g., Main Checking"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="institution">Financial Institution</Label>
                  <Input
                    id="institution"
                    value={newAccount.institution}
                    onChange={(e) => setNewAccount({ ...newAccount, institution: e.target.value })}
                    placeholder="e.g., Chase Bank"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="type">Account Type</Label>
                  <select
                    id="type"
                    value={newAccount.type}
                    onChange={(e) =>
                      setNewAccount({
                        ...newAccount,
                        type: e.target.value as "bank" | "credit" | "debit",
                      })
                    }
                    className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="bank">Bank Account</option>
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="balance">Current Balance</Label>
                  <Input
                    id="balance"
                    type="number"
                    step="0.01"
                    value={newAccount.balance}
                    onChange={(e) =>
                      setNewAccount({ ...newAccount, balance: parseFloat(e.target.value) || 0 })
                    }
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div>
                <Label>Account Color</Label>
                <div className="flex gap-2 mt-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setNewAccount({ ...newAccount, color: color.value })}
                      className={`w-8 h-8 rounded-full ${color.value} ${
                        newAccount.color === color.value
                          ? "ring-2 ring-offset-2 ring-slate-400"
                          : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600">
                  Connect Account
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map((account) => {
          const Icon = getAccountIcon(account.type);
          return (
            <Card key={account.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${account.color} bg-opacity-20`}>
                    <Icon className={`w-6 h-6 ${account.color.replace("bg-", "text-")}`} />
                  </div>
                  <button
                    onClick={() => onRemoveAccount(account.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <p className="text-sm text-slate-500">{account.institution}</p>
                  <p className="font-semibold text-slate-800 text-lg">{account.name}</p>
                  <p
                    className={`text-2xl font-bold mt-2 ${
                      account.balance >= 0 ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {account.balance < 0 ? "-" : ""}$
                    {Math.abs(account.balance).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                  <span className="inline-block mt-2 px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600 capitalize">
                    {account.type} Account
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {accounts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-slate-200">
          <CreditCard className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">No accounts connected yet</p>
          <p className="text-sm text-slate-400 mt-1">Add your first account to get started</p>
        </div>
      )}
    </div>
  );
}