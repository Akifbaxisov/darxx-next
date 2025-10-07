'use client';

import { FacebookIcon, MailIcon, TwitterIcon } from 'lucide-react';
import TelegramIcon from 'public/icons/telegram.svg';
import WhatsAppIcon from 'public/icons/whatsapp.svg';
import {
  EmailShareButton,
  FacebookShareButton,
  TelegramShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from 'react-share';
import Image from 'next/image';

type Props = {
  url?: string;
};

function ShareSocialMedia({ url }: Props) {
  // window yalnız clientdə mövcuddur
  const shareUrl = typeof window !== 'undefined' ? url ?? window.location.href : '';

  return (
    <div className="flex items-center justify-between">
      <FacebookShareButton
        url={shareUrl}
        className="border-brend rounded-full p-1 hover:bg-brend-20/50 duration-100"
        style={{ border: '2px solid' }}
      >
        <FacebookIcon className="text-brend" />
      </FacebookShareButton>

      <TwitterShareButton
        url={shareUrl}
        className="border-brend rounded-full p-1 hover:bg-brend-20/50 duration-100"
        style={{ border: '2px solid' }}
      >
        <TwitterIcon className="text-brend" />
      </TwitterShareButton>

      <TelegramShareButton
        url={shareUrl}
        className="border-brend rounded-full p-1 hover:bg-brend-20/50 duration-100"
        style={{ border: '2px solid' }}
      >
        <Image src={TelegramIcon} alt="Telegram" width={24} height={24} />
      </TelegramShareButton>

      <WhatsappShareButton
        url={shareUrl}
        className="border-brend rounded-full p-1 hover:bg-brend-20/50 duration-100"
        style={{ border: '2px solid' }}
      >
        <Image src={WhatsAppIcon} alt="WhatsApp" width={24} height={24} />
      </WhatsappShareButton>

      <EmailShareButton
        url={shareUrl}
        className="border-brend rounded-full p-1 hover:bg-brend-20/50 duration-100"
        style={{ border: '2px solid' }}
      >
        <MailIcon className="text-brend" />
      </EmailShareButton>
    </div>
  );
}

export default ShareSocialMedia;
