import '../tw.css';
import '../(en)/en.css';
import Root from '@/components/Root';

export default function Layout({ children }) { return <Root lang="en" className="typo-a font-1 nav-on case-doc" eye={false}>{children}</Root>; }
