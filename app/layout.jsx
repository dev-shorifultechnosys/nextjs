import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Quimigrate.AI | Immigration Paperwork Handled by Conversation',
  description: 'AI-guided immigration form preparation for individuals and law firms.',
  icons: {
    icon: '/assets/img/favicon.png'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
