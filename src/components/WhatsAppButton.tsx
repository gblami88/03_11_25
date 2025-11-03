import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/351912345678', '_blank');
  };

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.05] z-50"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
