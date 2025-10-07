'use client';

import ArrowIcon from '@/assets/icons/arrow-right.svg';
import FacebookIcon from '@/assets/icons/facebook.svg';
import InstagramIcon from '@/assets/icons/instagram.svg';
import LinkedinIcon from '@/assets/icons/linkedin.svg';
import TwitterIcon from '@/assets/icons/twitter.svg';
import LogoImg from '@/assets/images/logo.svg';
import ChangeLanguage from '@/components/common/change-language';
import { Spinner } from '@/components/common/spinner';
import { paths } from '@/lib/constants/paths';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiPhone } from 'react-icons/fi';
import { IoMailOpenOutline } from 'react-icons/io5';
import Link from 'next/link';
import { usePostApiV1ClientContactsCallMeMutation } from '@/service/api/allApis';
import { toast } from 'sonner';

const Footer = () => {
  const [contactWithNumber, setContactWithNumber] = useState('');
  const [contactWithEmail, setContactWithEmail] = useState('');
  const [mutate, { isLoading }] = usePostApiV1ClientContactsCallMeMutation();
  const { t } = useTranslation();

  function handleContactWithNumberFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate({
      darxApplicationDtOsContactsDtoCallMeRequestDto: {
        phoneOrEmailAdress: contactWithNumber,
      },
    })
      .unwrap()
      .then(() => {
        setContactWithNumber('');
        toast.success(t('footer.information-sent'));
      });
  }

  function handleContactWithEmailFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate({
      darxApplicationDtOsContactsDtoCallMeRequestDto: {
        phoneOrEmailAdress: contactWithEmail,
      },
    })
      .unwrap()
      .then(() => {
        setContactWithEmail('');
        toast.success(t('footer.information-sent'));
      });
  }

  return (
    <footer
      id="footer"
      className="mt-20 hidden md:block w-full bg-brend-05 md:py-[35px] lg:py-[50px]"
    >
      {/* Top Section */}
      <div className="md:w-[912px] lg:w-[1286px] mx-auto py-10 md:px-[48px] lg:px-[92px] border-[3px] border-txt-60 flex justify-between items-center z-[1] relative">
        {/* Left Side */}
        <div className="w-[484px]">
          <Link href={paths.home} className="flex items-center gap-x-2">
            <LogoImg className="hidden md:block" />
            <p className="text-white md:text-black font-newsreader text-[24px] leading-[24px] font-normal tracking-[0.04em] translate-y-0.5">
              DARXX
            </p>
          </Link>

          {/* Call request form */}
          <form onSubmit={handleContactWithNumberFormSubmit} className="mt-5 w-[416px]">
            <label
              className="flex mb-3 text-txt-60 font-medium text-[15px]"
              htmlFor="footer-contact-with-number"
            >
              {t('footer.we-call-you')}
            </label>
            <div className="flex gap-x-4">
              <input
                onChange={(e) => setContactWithNumber(e.target.value)}
                value={contactWithNumber}
                id="footer-contact-with-number"
                type="text"
                className="px-4 py-3 border border-txt-60 rounded-[5px] text-[15px] w-full placeholder:text-txt-40 placeholder:font-medium hover:border-brend focus:border-primary focus:hover:border-primary outline-none duration-100"
                placeholder={t('footer.write-your-number')}
              />
              <button
                disabled={isLoading}
                className="flex items-center justify-center px-4 py-3 text-txt-60 border border-txt-60 rounded-[5px] text-[15px] hover:bg-primary disabled:hover:!bg-transparent hover:text-white disabled:hover:text-txt-60 duration-100"
              >
                {isLoading && <Spinner size={12} color="#B1924C" />}
                {t('footer.verify')}
              </button>
            </div>
          </form>

          {/* Email subscription form */}
          <form onSubmit={handleContactWithEmailFormSubmit} className="mt-5 w-[416px]">
            <label
              className="flex mb-3 text-txt-60 font-medium text-[15px]"
              htmlFor="footer-contact-with-email"
            >
              {t('footer.get-emails')}
            </label>
            <div className="flex gap-x-4">
              <input
                onChange={(e) => setContactWithEmail(e.target.value)}
                value={contactWithEmail}
                id="footer-contact-with-email"
                type="text"
                className="px-4 py-3 border border-txt-60 rounded-[5px] text-[15px] w-full placeholder:text-txt-40 placeholder:font-medium hover:border-brend focus:border-primary focus:hover:border-primary outline-none duration-100"
                placeholder={t('footer.write-your-email')}
              />
              <button
                type="submit"
                disabled={isLoading}
                aria-label="Spinner"
                className="flex items-center justify-center px-4 py-3 text-txt-60 border border-txt-60 rounded-[5px] text-[15px] hover:bg-primary hover:text-white disabled:hover:text-txt-60 duration-100 disabled:hover:!bg-transparent"
              >
                {isLoading && <Spinner size={12} color="#B1924C" />}
                {t('footer.verify')}
              </button>
            </div>
          </form>

          <p className="mt-5 text-xs font-medium text-txt-60">{t('footer.terms')}</p>
        </div>

        {/* Right Side */}
        <div className="flex gap-x-4 lg:gap-x-10">
          {/* Menu links */}
          <ul className="flex flex-col gap-y-2 text-base leading-[19px] md:w-[220px] lg:w-[270px] my-auto">
            <li>
              <Link
                href={paths.advert.list}
                className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
              >
                <ArrowIcon />
                {t('footer.ads')}
              </Link>
            </li>
            <li>
              <Link
                href={paths.agencies.list}
                className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
              >
                <ArrowIcon />
                {t('footer.agencies')}
              </Link>
            </li>
            <li>
              <Link
                href={paths.residentialComplexes.list}
                className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
              >
                <ArrowIcon />
                {t('footer.residental-complexes')}
              </Link>
            </li>
            <li>
              <Link
                href={paths.news.list}
                className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
              >
                <ArrowIcon />
                {t('general.news')}
              </Link>
            </li>
            <li>
              <Link
                href={paths.userAgreement}
                className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
              >
                <ArrowIcon />
                {t('general.user-agreement')}
              </Link>
            </li>
          </ul>

          {/* Socials */}
          <div>
            <h4 className="mb-[30px] text-xl font-bold text-txt-60 w-[140px]">
              {t('footer.follow-us')}
            </h4>
            <ul className="flex flex-col gap-y-5 text-[15px]">
              <li>
                <Link
                  href="https://www.facebook.com/share/16KmBfS5fp/?mibextid=wwXIfr"
                  target="_blank"
                  className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
                >
                  <FacebookIcon />
                  Facebook
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.instagram.com/darxx.az?igsh=MTA3Mnh6NXQ0dXp3ag=="
                  target="_blank"
                  className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
                >
                  <InstagramIcon />
                  Instagram
                </Link>
              </li>
              <li>
                <Link
                  href="https://x.com/GroupDarxx"
                  target="_blank"
                  className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
                >
                  <TwitterIcon />
                  Twitter
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.linkedin.com/in/darxx-group-51b484165"
                  target="_blank"
                  className="cursor-pointer duration-100 hover:text-txt-40 flex gap-x-2.5 items-center text-txt-60 font-medium"
                >
                  <LinkedinIcon />
                  Linkedin
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="md:w-[912px] lg:w-[1286px] mx-auto mt-6 relative z-10 hidden md:flex text-txt-60 h-9 items-center justify-between text-xs">
        <div className="flex">
          <p className="flex items-center gap-x-2 w-[180px]">
            <FiPhone />
            <a href="tel:+994553087001">994(55) 308-70-01</a>
          </p>
          <p className="flex items-center gap-x-2 w-[150px]">
            <FiPhone />
            <a href="tel:+994993087001">994(99) 308-70-01</a>
          </p>
        </div>
        <div className="flex items-center md:gap-x-8 lg:gap-x-[70px]">
          <p className="flex items-center justify-end gap-x-2 w-[100px]">
            <IoMailOpenOutline className="w-4 h-4" />
            <a href="mailto:info@darxx.az">info@darxx.az</a>
          </p>
          <div className="flex items-center md:gap-x-8 ">
            <ChangeLanguage color="brend" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
