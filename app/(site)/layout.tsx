import { MotionProvider } from "@/components/layout/motion-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { AnnouncementBar } from "@/components/sections/announcement-bar";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MotionProvider>
      <a
        href="#site-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:h-10 focus:items-center focus:rounded-full focus:bg-primary focus:px-5 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <div id="site-content">{children}</div>
      <SiteFooter />
      <WhatsAppButton />
    </MotionProvider>
  );
}
