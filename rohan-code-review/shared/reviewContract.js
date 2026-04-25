export const REVIEW_SEVERITIES = ["critical", "high", "medium", "low"];

export const REVIEW_FOCUS_AREAS = [
  { value: "bugs", label: "Bug detection" },
  { value: "performance", label: "Performance" },
  { value: "maintainability", label: "Maintainability" },
  { value: "security", label: "Security" },
  { value: "readability", label: "Readability" },
];

export const LANGUAGE_OPTIONS = [
  { value: "javascript", label: "JavaScript / React (ES6)" },
];

export const DEFAULT_SOURCE_CODE = `export const calculateCartTotal = (items, taxRate, couponCode) => {
  var subtotal = items.reduce((total, item) => {
    item.discount = item.discount || 0;
    return total + item.price * item.quantity - item.discount;
  });

  if (couponCode == "SAVE10") {
    subtotal = subtotal * 0.9;
  }

  console.log("subtotal", subtotal);
  return subtotal + subtotal * taxRate;
};
`;

export const DEFAULT_VALIDATION_CASES = {
  exportName: "calculateCartTotal",
  cases: [
    {
      label: "adds tax and discount correctly",
      args: [
        [
          { price: 100, quantity: 1, discount: 5 },
          { price: 50, quantity: 2, discount: 0 },
        ],
        0.1,
        "NONE",
      ],
      expected: 214.5,
    },
    {
      label: "applies the SAVE10 coupon before tax",
      args: [
        [
          { price: 100, quantity: 1, discount: 0 },
          { price: 20, quantity: 1, discount: 0 },
        ],
        0.05,
        "SAVE10",
      ],
      expected: 113.4,
    },
  ],
};

export const REVIEW_STATUS = {
  IDLE: "idle",
  SUBMITTING: "submitting",
  SUCCESS: "success",
  ERROR: "error",
};
