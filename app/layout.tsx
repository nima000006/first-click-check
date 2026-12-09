import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './styles.css';
export const metadata: Metadata={title:'First Click Check',description:'See what users can do before your React app is ready.'};
export default function Layout({children}:{children:ReactNode}) {
 return <html lang="en"><body><main>{children}</main></body></html>;
}
