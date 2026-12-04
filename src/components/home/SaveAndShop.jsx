'use client';

import React from 'react';
import Image from 'next/image';
import WrapperComponent from '@/components/common/WrapperComponent';
import CustomHeading from '@/components/common/CustomHeading';
import styles from './SaveAndShop.module.scss';

const DEFAULT_BANNERS = [
  {
    id: 'deals',
    title: 'Great Deals On Top Brands - 40% OFF',
    image: '/assets/images/save-shop/shop-banner1.png',
    alt: 'Great deals on top brands with up to 40% off',
  },
  {
    id: 'bulk',
    title: 'Bulk Orders With Better Pricing',
    image: '/assets/images/save-shop/shop-banner2.png',
    alt: 'Bulk orders with competitive pricing for businesses',
  },
  {
    id: 'ai-negotiation',
    title: 'Negotiate With AI',
    image: '/assets/images/save-shop/shop-banner3.png',
    alt: 'Negotiate better prices with Accordo AI',
  },
];

const SaveAndShop = ({
  title = 'MORE WAYS TO SAVE & SHOP',
  subTitle = 'Explore deals, business buying and AI-powered negotiation.',
  banners = DEFAULT_BANNERS,
}) => {
  if (!banners || !banners.length) return null;

  return (
    <WrapperComponent
      classes={{ sectionClass: `${styles['save-shop-section']} section-b-space` }}
      noRowCol={true}
    >
      {/* ── Section Header ── */}
      <CustomHeading
        customClass="mb-0"
        title={title}
        subTitle={subTitle}
      />

      {/* ── 3 Promotional Banners Grid ── */}
      <div className={styles['banners-grid']}>
        {banners.map((banner) => (
          <div key={banner.id} className={styles['banner-card-wrapper']}>
            <div className={styles['banner-card']}>
              <div className={styles['image-container']}>
                <Image
                  src={banner.image}
                  alt={banner.alt || banner.title}
                  width={600}
                  height={236}
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 33vw, 420px"
                  className={styles['banner-image']}
                  priority={false}
                  quality={85}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </WrapperComponent>
  );
};

export default SaveAndShop;

