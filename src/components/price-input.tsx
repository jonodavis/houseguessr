"use client";

import { useState, useRef } from "react";

interface PriceInputProps {
  onSubmit: (price: number) => void;
  disabled?: boolean;
}

export function PriceInput({ onSubmit, disabled = false }: PriceInputProps) {
  const [price, setPrice] = useState<string>("");
  const [isValid, setIsValid] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const formatNumberWithCommas = (num: string): string => {
    // Remove all non-digit characters
    const digitsOnly = num.replace(/\D/g, "");

    // Add commas for thousands
    return digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Allow only digits and commas
    if (/^[0-9,]*$/.test(value)) {
      const formatted = formatNumberWithCommas(value);
      setPrice(formatted);
      setIsValid(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (disabled) return;

    // Convert string to number (remove commas)
    const numericPrice = parseInt(price.replace(/,/g, ""), 10);

    // Validate price
    if (isNaN(numericPrice) || numericPrice <= 0) {
      setIsValid(false);
      inputRef.current?.focus();
      return;
    }

    // Reasonable bounds check (NZ$10K to NZ$50M)
    if (numericPrice < 10000 || numericPrice > 50000000) {
      setIsValid(false);
      inputRef.current?.focus();
      return;
    }

    setIsValid(true);
    onSubmit(numericPrice);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !disabled) {
      handleSubmit(e as React.FormEvent);
    }
  };

  const quickAmounts = [
    { label: "$300K", value: 300000 },
    { label: "$500K", value: 500000 },
    { label: "$750K", value: 750000 },
    { label: "$1M", value: 1000000 },
    { label: "$1.5M", value: 1500000 },
    { label: "$2M", value: 2000000 },
  ];

  const handleQuickAmount = (value: number) => {
    if (disabled) return;
    setPrice(formatNumberWithCommas(value.toString()));
    setIsValid(true);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border-2 border-gray-200 dark:border-gray-600">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
        💰 What&apos;s your guess?
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="price-input"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Enter your price guess (NZD)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-lg">$</span>
            </div>
            <input
              ref={inputRef}
              id="price-input"
              type="text"
              value={price}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              disabled={disabled}
              placeholder="750,000"
              className={`block w-full pl-7 pr-3 py-3 text-lg border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                !isValid
                  ? "border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-600"
                  : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              } dark:text-white`}
              autoComplete="off"
            />
          </div>
          {!isValid && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">
              Please enter a valid price between $10,000 and $50,000,000
            </p>
          )}
        </div>

        {/* Quick Amount Buttons */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Quick amounts:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {quickAmounts.map((amount) => (
              <button
                key={amount.value}
                type="button"
                onClick={() => handleQuickAmount(amount.value)}
                disabled={disabled}
                className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {amount.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={disabled || !price.trim()}
          className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold text-lg rounded-lg transition-colors disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none transition-all duration-200"
        >
          {disabled ? "Submitting..." : "🎯 Submit Guess"}
        </button>
      </form>
    </div>
  );
}
