import { products } from '@/data/products';
import HeroBanner from '@/components/home/HeroBanner';
import ServiceStrip from '@/components/home/ServiceStrip';
import CategoryRail from '@/components/home/CategoryRail';
import FeatureSplit from '@/components/home/FeatureSplit';
import Bestseller from '@/components/home/Bestseller';
import BrandValues from '@/components/home/BrandValues';
import BrandQuote from '@/components/home/BrandQuote';
import BrandCta from '@/components/home/BrandCta';

export default function HomePage() {
  const bestsellers = products.slice(0, 4);

  return (
    <div>
      <HeroBanner />
      <ServiceStrip />
      <CategoryRail />
      <FeatureSplit />
      <Bestseller products={bestsellers} />
      <BrandValues />
      <BrandQuote />
      <BrandCta />
    </div>
  );
}
