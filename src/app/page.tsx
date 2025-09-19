use client
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import NavbarBase from '@/components/navigation/NavbarBase';
import TokenBillboardHero from '@/components/sections/layouts/hero/TokenBillboardHero';
import SocialsAbout from '@/components/sections/layouts/about/SocialsAbout';
import HowToBuy3D from '@/components/sections/layouts/howtobuy/3DHTB';
import BigNumberTokenomics from '@/components/sections/layouts/tokenomics/BigNumberTokenomics';
import FooterLogo from '@/components/footer/FooterLogo';

const navbarProps = {
  logoSrc: '/images/logo.svg',
  logoAlt: 'Xeven Solutions Logo',
  logoText: 'Xeven Solutions',
  leftButtonText: 'Get Started',
  rightButtonText: 'Start Free Trial',
};

const heroProps = {
  title: 'Welcome to Xeven Solutions',
  subtitle: 'Your gateway to effortless onboarding.',
  contractAddress: '0x1234567890abcdef',
  copyButtonText: 'Copy Address',
  copiedText: 'Address Copied!',
};

const aboutProps = {
  title: 'About Us',
  descriptions: [
    'Xeven Solutions is dedicated to transforming the SaaS experience.',
    'Our platform provides simple onboarding processes for all users.',
    'Join us on a journey of seamless software experiences.',
  ],
};

const howToBuyProps = {
  title: 'How to Buy',
  steps: [
    { title: 'Step 1', description: 'Create an account.', image: '/images/placeholder1.avif', position: 'left', isCenter: false },
    { title: 'Step 2', description: 'Select a plan.', image: '/images/placeholder2.avif', position: 'center', isCenter: true },
    { title: 'Step 3', description: 'Complete payment.', image: '/images/placeholder3.avif', position: 'right', isCenter: false },
  ],
};

const tokenomicsProps = {
  title: 'Tokenomics',
  description: 'Explore our usage credits and plan tokens.',
  kpiItems: [
    { value: '100M', description: 'Total Supply', longDescription: 'Total number of tokens available.', icon: 'User' },
    { value: '10%', description: 'Tax Rate', longDescription: 'Tax applied to each transaction.', icon: 'Shield' },
    { value: '1:1', description: 'Liquidity Ratio', longDescription: 'Ratio of tokens to liquidity pool availability.', icon: 'Chart' },
  ],
};

const footerProps = {
  logoSrc: '/images/logo.svg',
  logoAlt: 'Xeven Logo',
  logoText: 'Xeven Solutions',
  columns: [
    { title: 'Company', items: [{ label: 'About', onClick: () => {} }, { label: 'Careers', onClick: () => {} }] },
    { title: 'Services', items: [{ label: 'Consulting', onClick: () => {} }, { label: 'Development', onClick: () => {} }] },
    { title: 'Support', items: [{ label: 'Contact', onClick: () => {} }, { label: 'FAQ', onClick: () => {} }] },
  ],
  copyrightText: '© 2024 Xeven Solutions. All rights reserved.',
  onPrivacyClick: () => {},
};

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: 'futuristicAndOutOfBox', colorTemplate: 2, textAnimation: 'slide' }}>
      <div id="nav" data-section="nav">
        <NavbarBase {...navbarProps} />
      </div>
      <div id="hero" data-section="hero">
        <TokenBillboardHero {...heroProps} />
      </div>
      <div id="about" data-section="about">
        <SocialsAbout {...aboutProps} />
      </div>
      <div id="how-to-buy" data-section="how-to-buy">
        <HowToBuy3D {...howToBuyProps} />
      </div>
      <div id="tokenomics" data-section="tokenomics">
        <BigNumberTokenomics {...tokenomicsProps} />
      </div>
      <div id="footer" data-section="footer">
        <FooterLogo {...footerProps} />
      </div>
    </SiteThemeProvider>
  );
}