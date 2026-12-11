import { z } from "zod";

export const expenseSchema = z.object({
  amount: z
    .string()
    .trim()
    .regex(/^\d{1,10}(\.\d{1,2})?$/, "Enter an amount like 450 or 450.50")
    .refine((value) => Number(value) > 0, "Amount must be more than 0"),
  categoryId: z.union([z.literal(""), z.uuid("Choose a valid category")]),
  spentOn: z.iso
    .date("Enter a valid date")
    .refine(
      (value) =>
        value <=
        new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" }),
      "Date can't be in the future",
    ),
  note: z.string().trim().max(200, "Note must be 200 characters or less"),
});
