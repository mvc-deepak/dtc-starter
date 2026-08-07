import { Github } from "@medusajs/icons";
import { Button, Heading, Text } from "@modules/common/components/ui";
const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-[#eef2f7]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),transparent_35%)]" />
      <div className="content-container relative min-h-[72vh] py-24">
        <div className="relative w-full max-w-4xl rounded-[32px] border border-gray-200 bg-white/95 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-14">
          <span className="inline-flex rounded-full bg-ui-interactive/10 px-4 py-2 text-sm font-semibold text-ui-interactive uppercase tracking-[0.3em]">
            Tailored for conversion
          </span>
          <Heading
            level="h1"
            className="mt-6 text-5xl small:text-6xl leading-[4rem] text-ui-fg-base font-semibold"
          >
            Build the next generation of ecommerce storefronts
          </Heading>
          <Text className="mt-4 max-w-3xl text-lg leading-8 text-ui-fg-muted">
            A premium Medusa storefront with clean product surfaces, bold CTA styling, and a modern shopping experience.
          </Text>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="/" className="w-full sm:w-auto">
              <Button size="large" className="w-full sm:w-auto">
                Explore products
              </Button>
            </a>
            <a href="https://github.com/medusajs/dtc-starter" target="_blank" className="w-full sm:w-auto">
              <Button variant="secondary" size="large" className="w-full sm:w-auto">
                View on GitHub <Github />
              </Button>
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-3 text-sm text-ui-fg-muted">
            <div className="rounded-full bg-ui-interactive/10 px-4 py-2">Built for modern brands</div>
            <div className="rounded-full bg-ui-fg-muted/10 px-4 py-2">Fast product discovery</div>
            <div className="rounded-full bg-ui-fg-muted/10 px-4 py-2">Mobile-first experience</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero;
