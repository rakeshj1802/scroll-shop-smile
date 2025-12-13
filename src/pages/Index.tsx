import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { TrustBadges } from '@/components/home/TrustBadges';
import { TrendingProducts } from '@/components/home/TrendingProducts';
import { HowItWorks } from '@/components/home/HowItWorks';
import { WhyBuyFromUs } from '@/components/home/WhyBuyFromUs';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <TrustBadges />
      <TrendingProducts />
      <HowItWorks />
      <WhyBuyFromUs />
    </Layout>
  );
};

export default Index;
