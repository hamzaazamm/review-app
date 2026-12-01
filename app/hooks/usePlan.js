import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";
import { useRouteLoaderData } from "react-router";

export function usePlan() {
    const { shop } = useRouteLoaderData("routes/app");
    const planName = shop?.planName ?? null;
    return {
        planName,
        isPro: isPlanAtLeast(planName, PLAN_KEYS.PRO),
        isStarter: isPlanAtLeast(planName, PLAN_KEYS.STARTER),
    };
}
