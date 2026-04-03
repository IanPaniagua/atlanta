import HeroSection from '@/components/sections/HeroSection'
import ProblemsSection from '@/components/sections/ProblemsSection'
import ProductsSection from '@/components/sections/ProductsSection'
import SocialProofSection from '@/components/sections/SocialProofSection'
import CoverageSection from '@/components/sections/CoverageSection'
import AboutSection from '@/components/sections/AboutSection'
import GuaranteeSection from '@/components/sections/GuaranteeSection'
import ReferralSection from '@/components/sections/ReferralSection'
import ContactSection from '@/components/sections/ContactSection'
import { FEATURE_FLAGS } from '@/lib/constants'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemsSection />
      <ProductsSection />
      <SocialProofSection />
      <CoverageSection />
      <AboutSection />
      <GuaranteeSection />
      {FEATURE_FLAGS.SHOW_REFERRAL_SECTION && <ReferralSection />}
      <ContactSection />
    </>
  )
}
