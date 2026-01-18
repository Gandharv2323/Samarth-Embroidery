import { LandingPage } from '@/components/landing/LandingPage';
import { AuthProvider } from '@/contexts/AuthContext';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <AuthProvider>
      <LandingPage />
      <WhatsAppButton />
    </AuthProvider>
  );
};

export default Index;

