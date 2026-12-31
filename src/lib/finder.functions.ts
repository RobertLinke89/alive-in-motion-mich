import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { GOAL_MAX, GOAL_MIN } from "./finder";
import { recommend } from "./finder.server";

export const findMovement = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ goal: z.string().trim().min(GOAL_MIN).max(GOAL_MAX) }).parse(d))
  .handler(async ({ data }) => recommend(data.goal));
