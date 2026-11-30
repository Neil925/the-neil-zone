import type { NextConfig } from "next"
import createMdx from "@next/mdx"

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
}

const withMdx = createMdx({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
})

export default withMdx(nextConfig)
