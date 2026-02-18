"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useState } from "react";

export default function CheckoutPage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<"school" | "u" | null>(null);

  const schoolDonations = [
    { amount: 30, description: "Field trip expenses for a student" },
    { amount: 50, description: "Technology expenses for a student" },
    { amount: 150, description: "Project supplies for a student" },
    { amount: 2000, description: "Full year program expenses" },
  ];

  const uDonations = [
    { amount: 100, description: "Books and supply expenses" },
    { amount: 250, description: "Coaching expenses" },
    { amount: 1000, description: "Internship stipend (half)" },
    { amount: 11000, description: "Full year tuition and expenses" },
  ];

  const donations = selectedProgram === "school" ? schoolDonations : selectedProgram === "u" ? uDonations : [];

  const finalAmount = selectedAmount || (customAmount ? parseFloat(customAmount) : null);

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Checkout Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl">
          <h1 className="text-[#2d7a8c] text-4xl md:text-5xl font-bold mb-4 text-center">Make Your Donation</h1>
          <p className="text-gray-700 text-center mb-12 text-lg">
            Choose which program you'd like to support and select your donation amount.
          </p>

          {/* Program Selection */}
          <div className="mb-12">
            <h2 className="text-[#2d7a8c] text-2xl font-bold mb-6">Step 1: Choose a Program</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setSelectedProgram("school");
                  setSelectedAmount(null);
                  setCustomAmount("");
                }}
                className={`p-6 rounded-lg border-2 transition-all ${
                  selectedProgram === "school"
                    ? "border-[#7cc142] bg-[#d2e9b7]"
                    : "border-gray-300 hover:border-[#2d7a8c]"
                }`}
              >
                <h3 className="text-[#2d7a8c] text-xl font-bold mb-2">Workshop School</h3>
                <p className="text-gray-700">Support our middle school students</p>
              </button>
              <button
                onClick={() => {
                  setSelectedProgram("u");
                  setSelectedAmount(null);
                  setCustomAmount("");
                }}
                className={`p-6 rounded-lg border-2 transition-all ${
                  selectedProgram === "u"
                    ? "border-[#7cc142] bg-[#d2e9b7]"
                    : "border-gray-300 hover:border-[#2d7a8c]"
                }`}
              >
                <h3 className="text-[#2d7a8c] text-xl font-bold mb-2">Workshop U</h3>
                <p className="text-gray-700">Support our college access program</p>
              </button>
            </div>
          </div>

          {/* Amount Selection */}
          {selectedProgram && (
            <div className="mb-12">
              <h2 className="text-[#2d7a8c] text-2xl font-bold mb-6">Step 2: Choose an Amount</h2>
              <div className="space-y-3 mb-6">
                {donations.map((donation) => (
                  <button
                    key={donation.amount}
                    onClick={() => {
                      setSelectedAmount(donation.amount);
                      setCustomAmount("");
                    }}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedAmount === donation.amount
                        ? "border-[#7cc142] bg-[#d2e9b7]"
                        : "border-gray-300 hover:border-[#2d7a8c]"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">{donation.description}</span>
                      <span className="text-[#7cc142] font-bold text-lg">${donation.amount}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="mb-8">
                <label className="block text-gray-700 font-semibold mb-2">Or enter a custom amount:</label>
                <div className="flex gap-2">
                  <span className="text-2xl text-gray-700 pt-2">$</span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    placeholder="0.00"
                    className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#7cc142] focus:outline-none"
                  />
                </div>
              </div>

              {/* Donation Summary */}
              {finalAmount && (
                <div className="bg-[#d2e9b7] p-6 rounded-lg mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-700 text-lg">Program:</span>
                    <span className="font-bold text-[#2d7a8c]">
                      {selectedProgram === "school" ? "Workshop School" : "Workshop U"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t-2 border-[#2d7a8c] pt-4">
                    <span className="text-gray-700 text-xl font-bold">Donation Amount:</span>
                    <span className="text-[#7cc142] text-3xl font-bold">${finalAmount.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-4">
                    100% of your donation goes directly to student-facing expenses. All donations are tax deductible.
                  </p>
                </div>
              )}

              {/* Donate Button */}
              {finalAmount && (
                <button className="w-full bg-[#2d7a8c] text-white py-4 rounded-lg font-bold text-xl hover:bg-[#1f5a68] transition-colors mb-4">
                  Proceed to Payment
                </button>
              )}

              {/* Back Button */}
              <Link
                href="/donate"
                className="block text-center text-[#2d7a8c] hover:underline py-2"
              >
                Back to Donation Info
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
