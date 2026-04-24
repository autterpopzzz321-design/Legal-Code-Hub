import { useState, useRef } from "react";
import { Camera, Upload, Check, X, FileText } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import type { Account, Transaction } from "../App";

interface ReceiptScannerProps {
  onAddTransaction: (transaction: Omit<Transaction, "id">) => void;
  accounts: Account[];
}

export default function ReceiptScanner({ onAddTransaction, accounts }: ReceiptScannerProps) {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState({
    description: "",
    amount: 0,
    date: new Date().toISOString().split("T")[0],
    category: "",
    accountId: accounts[0]?.id || "",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    "Groceries",
    "Dining",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Health",
    "Utilities",
    "Other",
  ];

  const handleFileCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCapturedImage(event.target?.result as string);
        simulateScan();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateScan = () => {
    setIsScanning(true);
    const mockDescriptions = [
      "Whole Foods Market",
      "Shell Gas Station",
      "Target",
      "Starbucks",
      "Amazon Purchase",
    ];
    const mockAmounts = [45.67, 89.99, 156.78, 23.45, 234.56];
    const mockCategories = ["Groceries", "Transportation", "Shopping", "Dining", "Shopping"];

    const randomIndex = Math.floor(Math.random() * mockDescriptions.length);

    setTimeout(() => {
      setScannedData({
        ...scannedData,
        description: mockDescriptions[randomIndex],
        amount: mockAmounts[randomIndex],
        category: mockCategories[randomIndex],
      });
      setIsScanning(false);
      setShowForm(true);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTransaction({
      ...scannedData,
      type: "expense",
    });
    resetScanner();
  };

  const resetScanner = () => {
    setCapturedImage(null);
    setShowForm(false);
    setIsScanning(false);
    setScannedData({
      description: "",
      amount: 0,
      date: new Date().toISOString().split("T")[0],
      category: "",
      accountId: accounts[0]?.id || "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-slate-800">Receipt Scanner</h2>
        <p className="text-slate-500 text-sm">Take a photo or upload a receipt to automatically track expenses</p>
      </div>

      {!capturedImage ? (
        <Card className="border-0 shadow-md max-w-xl mx-auto">
          <CardContent className="p-8">
            <div className="space-y-6">
              {/* Camera Upload */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-8 h-8 text-emerald-500" />
                </div>
                <p className="text-slate-800 font-medium mb-1">Take a Photo</p>
                <p className="text-sm text-slate-500">Use your camera to capture a receipt</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileCapture}
                className="hidden"
              />

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">or</span>
                </div>
              </div>

              {/* File Upload */}
              <div className="flex justify-center">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileCapture}
                    className="hidden"
                  />
                  <div className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">
                    <Upload className="w-5 h-5 text-slate-600" />
                    <span className="text-slate-700 font-medium">Upload from Device</span>
                  </div>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="max-w-xl mx-auto space-y-4">
          {/* Preview */}
          <Card className="border-0 shadow-md overflow-hidden">
            <div className="relative">
              <img
                src={capturedImage}
                alt="Captured receipt"
                className="w-full h-64 object-cover"
              />
              <button
                onClick={resetScanner}
                className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </Card>

          {/* Scanning Indicator */}
          {isScanning && (
            <Card className="border-0 shadow-md bg-blue-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  <p className="text-blue-700 font-medium">Scanning receipt...</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Edit Form */}
          {showForm && !isScanning && (
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-emerald-50 border-b border-emerald-100">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-500" />
                  <CardTitle className="text-lg text-emerald-700">Receipt Scanned Successfully</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        value={scannedData.description}
                        onChange={(e) => setScannedData({ ...scannedData, description: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="amount">Amount</Label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        value={scannedData.amount || ""}
                        onChange={(e) => setScannedData({ ...scannedData, amount: parseFloat(e.target.value) || 0 })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={scannedData.date}
                        onChange={(e) => setScannedData({ ...scannedData, date: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <select
                        id="category"
                        value={scannedData.category}
                        onChange={(e) => setScannedData({ ...scannedData, category: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="account">Account</Label>
                      <select
                        id="account"
                        value={scannedData.accountId}
                        onChange={(e) => setScannedData({ ...scannedData, accountId: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      >
                        {accounts.map((acc) => (
                          <option key={acc.id} value={acc.id}>
                            {acc.name} ({acc.institution})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 flex-1">
                      <Check className="w-4 h-4 mr-2" />
                      Save Transaction
                    </Button>
                    <Button type="button" variant="outline" onClick={resetScanner}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Instructions */}
      <Card className="border-0 shadow-md max-w-xl mx-auto bg-slate-50">
        <CardContent className="p-6">
          <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-500" />
            How it works
          </h3>
          <ol className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">1</span>
              Take a photo or upload an image of your receipt
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">2</span>
              Our scanner extracts the merchant, amount, and date
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">3</span>
              Review and confirm the details to add to your transactions
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}