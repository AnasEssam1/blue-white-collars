export const tools = [
  {
    type: "function" as const,
    function: {
      name: "save_field",
      description: "احفظ حقل واحد من بروفايل العامل بعد ما تتأكد منه",
      parameters: {
        type: "object",
        properties: {
          field: {
            type: "string",
            enum: ["full_name", "age", "city", "trade", "years_experience", "expected_salary"],
          },
          value: { type: "string" },
        },
        required: ["field", "value"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "finish_interview",
      description: "ناديها لما كل الحقول تتملى",
      parameters: {
        type: "object",
        properties: { summary: { type: "string" } },
        required: ["summary"],
      },
    },
  },
];