import "@/styles/globals.css";
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { Providers } from "@/providers";
import Root from "@/layout/root";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <Root>{children}</Root>
        </Providers>
      </body>
    </html>
  );
}
