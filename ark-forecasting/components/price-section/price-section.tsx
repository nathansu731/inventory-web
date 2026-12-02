import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { PRICING_PLANS, type PricingAction } from "@/components/price-section/price-data";
import { PricePlanCard } from "@/components/price-section/price-plan-card";

type PriceSectionProps = {
  handleContactSales: () => void;
  handleSignUp: (plan: string) => void;
};

export const PriceSection = ({ handleContactSales, handleSignUp }: PriceSectionProps) => {
  const handlePrimaryAction = (action: PricingAction, plan: string) => {
    if (action === "sales") {
      handleContactSales();
      return;
    }
    handleSignUp(plan);
  };

  return (
    <section
      id="pricing"
      className="w-full py-20 md:py-32 bg-muted/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_40%,transparent_100%)]" />

      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
        >
          <Badge className="rounded-full px-4 py-1.5 text-sm font-medium" variant="secondary">
            Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Choose Your Forecasting Plan
          </h2>
          <p className="max-w-[800px] text-muted-foreground md:text-lg">
            Start free with no expiry, then upgrade when you need more monthly SKU runs.
          </p>
        </motion.div>

        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {PRICING_PLANS.map((plan, index) => (
            <PricePlanCard
              key={plan.name}
              delay={index * 0.1}
              onPrimaryAction={handlePrimaryAction}
              plan={plan}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
