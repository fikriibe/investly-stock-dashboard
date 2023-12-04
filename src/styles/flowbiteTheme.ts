const flowbiteTheme = {
  theme: {
    label: {
      root: {
        disabled: "opacity-50",
      },
    },
    textInput: {
      field: {
        input: {
          base: "px-4 text-neutral-700 block w-full border focus:outline-none",
          colors: {
            gray: "bg-neutral-200 border-neutral-300 focus:bg-primary-100 focus:border-primary-600",
            success:
              "bg-success-100 border-success-300 focus:bg-primary-100 focus:border-primary-600",
            failure:
              "bg-error-100 border-error-300 focus:bg-primary-100 focus:border-primary-600",
          },
          sizes: {
            large: "text-[16px] leading-[24px] py-3",
            medium: "text-[14px] leading-[20px] py-[10px]",
            small: "text-[12px] leading-[16px] py-[7px]",
          },
        },
      },
    },
  },
};

export default flowbiteTheme;
