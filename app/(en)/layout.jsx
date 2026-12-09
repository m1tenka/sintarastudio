import '../tw.css';
import './en.css';
import Root from '@/components/Root';

export default function Layout({ children }) { return <Root lang="en">{children}</Root>; }
