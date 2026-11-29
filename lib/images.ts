import heroBiWorkspace from '@/src/assets/images/hero_bi_workspace_1795773102605.jpg';
import industryManufacturing from '@/src/assets/images/industry_manufacturing_1795773103893.jpg';
import industryWholesale from '@/src/assets/images/industry_wholesale_warehouse_1795773210755.jpg';
import industryConstruction from '@/src/assets/images/industry_construction_interior_1795773125459.jpg';
import industryRetail from '@/src/assets/images/industry_retail_ecommerce_1795773283759.jpg';
import industryLogistics from '@/src/assets/images/industry_logistics_transport_1795773130829.jpg';
import type { StaticImageData } from 'next/image';

export const HERO_WORKSPACE_IMAGE: StaticImageData = heroBiWorkspace;

export const INDUSTRY_IMAGES: Record<
  'manufacturing' | 'wholesale' | 'construction' | 'retail' | 'logistics',
  StaticImageData
> = {
  manufacturing: industryManufacturing,
  wholesale: industryWholesale,
  construction: industryConstruction,
  retail: industryRetail,
  logistics: industryLogistics,
};
