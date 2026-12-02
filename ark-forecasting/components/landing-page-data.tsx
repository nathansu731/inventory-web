import { BarChart, Brain, Package, Target, Users, Zap } from "lucide-react";
import type React from "react";

export const features = [
  {
    title: "AI-Powered Demand Forecasting",
    description:
      "Forecast unit demand by item and location from your sales history.",
    icon: <Brain className="size-5" />,
  },
  {
    title: "Inventory Optimization",
    description:
      "See which items may run short and check the stock count behind each buying decision.",
    icon: <Package className="size-5" />,
  },
  {
    title: "Reorder Shortlist",
    description:
      "Export suggested quantities and order-by dates for review before placing supplier orders.",
    icon: <Zap className="size-5" />,
  },
  {
    title: "Advanced Analytics",
    description:
      "Gain insights with comprehensive reporting on inventory performance, forecast accuracy, and trends.",
    icon: <BarChart className="size-5" />,
  },
  {
    title: "Accounting File Imports",
    description:
      "Upload Xero invoice CSVs, MYOB AccountRight Item Sales exports or your own sales CSV.",
    icon: <Target className="size-5" />,
  },
  {
    title: "Scenario Comparison",
    description:
      "Compare a change in demand with the baseline forecast before deciding how much to buy.",
    icon: <Users className="size-5" />,
  },
];

export const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};
