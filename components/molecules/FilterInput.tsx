"use client";

import React, { useState } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

interface FilterInputProps {
  onFilterChange: (threshold: number) => void;
  initialThreshold?: number;
}

export const FilterInput: React.FC<FilterInputProps> = ({
  onFilterChange,
  initialThreshold = 0,
}) => {
  const [threshold, setThreshold] = useState<string>(
    initialThreshold.toString()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numValue = parseFloat(threshold);
    if (!isNaN(numValue) && numValue >= 0) {
      onFilterChange(numValue);
    }
  };

  const handleReset = () => {
    setThreshold("0");
    onFilterChange(0);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-end">
      <div className="flex-1">
        <Input
          type="number"
          label="Sales Threshold"
          placeholder="Enter minimum sales amount"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          min="0"
          step="1000"
        />
      </div>
      <Button type="submit" variant="primary">
        Apply Filter
      </Button>
      <Button type="button" variant="outline" onClick={handleReset}>
        Reset
      </Button>
    </form>
  );
};

