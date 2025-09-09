import z from "zod";

interface BirthdayValType {
  day: string;
  month: string;
  year: string;
}

export const validateDateOfBirth = (
  val: BirthdayValType,
  ctx: z.core.$RefinementCtx<{
    day: string;
    month: string;
    year: string;
  }>,
) => {
  const day = Number(val.day);
  const month = Number(val.month);
  const year = Number(val.year);
  const date = new Date(year, month - 1, day);

  if (!day && !month && !year) {
    return;
  }

  if (!day || !month || !year) {
    ctx.addIssue({
      code: "custom",
      message: "Please provide a complete date of birth (day, month, year).",
    });
    return;
  }

  if (year < 1940) {
    ctx.addIssue({
      code: "custom",
      message: "Year must be greater than or equal to 1940.",
    });
    return;
  }

  if (date > new Date()) {
    ctx.addIssue({
      code: "custom",
      message: "Date of birth cannot be in the future.",
    });
    return;
  }

  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isValid) {
    ctx.addIssue({
      code: "custom",
      message: "Invalid date of birth.",
    });
  }
};
