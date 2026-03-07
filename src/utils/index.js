export const genId = () => "t" + Math.random().toString(36).slice(2, 9);

export const fmtDate = (d) => {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export const isOverdue = (d) => d && new Date(d) < new Date();

export const clsx = (...classes) => classes.filter(Boolean).join(" ");
