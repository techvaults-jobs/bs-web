import { createCn } from "cn/config"

/**
 * Class merger aware of the project's custom type scale, so `text-h2`
 * (a font size) is not mistaken for a colour and dropped next to `text-ink`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "h4", "lead", "body", "eyebrow"] }],
    },
  },
})
