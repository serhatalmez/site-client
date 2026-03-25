const PASSWORD_RULES = [
  { label: "Lowercase letter (a-z)", test: (pw: string) => /[a-z]/.test(pw) },
  { label: "Uppercase letter (A-Z)", test: (pw: string) => /[A-Z]/.test(pw) },
  { label: "Number (0-9)", test: (pw: string) => /\d/.test(pw) },
  {
    label: "Special character (!@#$...)",
    test: (pw: string) => /[^A-Za-z0-9]/.test(pw),
  },
  { label: "At least 8 characters", test: (pw: string) => pw.length >= 8 },
];

const PasswordRequirements = ({ password }: { password: string }) => {
  if (!password) return null;

  const allPassed = PASSWORD_RULES.every((rule) => rule.test(password));
  if (allPassed) return null;

  return (
    <div className="-mt-1 flex flex-col gap-1">
      {PASSWORD_RULES.map((rule) => {
        const passed = rule.test(password);
        return (
          <div key={rule.label} className="flex items-center gap-1.5">
            <span
              className={`text-xs ${passed ? "text-green-500" : "text-light-4"}`}
            >
              {passed ? "✓" : "○"}
            </span>
            <span
              className={`text-xs ${passed ? "text-green-500" : "text-light-4"}`}
            >
              {rule.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default PasswordRequirements;
