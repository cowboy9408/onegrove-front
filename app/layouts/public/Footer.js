import Image from 'next/image'
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="relative pt-[94px] px-[98px] pb-[27px] bg-[#E6E2E1]">
      <div className="flex flex-col gap-[40px]">
        <div className="flex justify-between">
          <div>
            <h3><Link href="/"><Image src="/images/logo_footer.svg" width={318} height={39} alt={'logo'} /></Link></h3>
            <ul className="flex flex-col gap-[30px] mt-[62px]">
              <li>
                <ul className="flex gap-[62px]">
                  <li>
                    <h4 className="font-semibold text-[#333] text-[24px] leading-[34px]">{t("footer.contact.address.title")}</h4>
                    <p className="font-medium text-[#666] text-[20px] leading-[28px] mt-[4px]">{t("footer.contact.address.detail")}</p>
                  </li>
                  <li>
                  <h4 className="font-semibold text-[#333] text-[24px] leading-[34px]">{t("footer.contact.tel.title")}</h4>
                  <p className="font-medium text-[#666] text-[20px] leading-[28px] mt-[4px]">{t("footer.contact.tel.detail")}</p>
                  </li>
                </ul>
              </li>
              <li>
                <ul className="flex gap-[24px]">
                  <li><Link className="font-medium text-[#333] text-[18px]" href="/about">{t("footer.etcmenu.sitemap")}</Link></li>
                  <li><Link className="font-medium text-[#333] text-[18px]" href="/about">{t("footer.etcmenu.floor")}</Link></li>
                  <li><Link className="font-medium text-[#333] text-[18px]" href="/about">{t("footer.etcmenu.map")}</Link></li>
                  <li><Link className="font-medium text-[#333] text-[18px]" href="/about">{t("footer.etcmenu.service")}</Link></li>
                </ul>
              </li>
              <li>
                <ul className="flex gap-[20px]">
                  <li><Link href="/about"><Image src="/images/icon/icon_footer_instagram.svg" width={40} height={40} alt={'instagram'} /></Link></li>
                  <li><Link href="/about"><Image src="/images/icon/icon_footer_facebook.svg" width={40} height={40} alt={'facebook'} /></Link></li>
                  <li><Link href="/about"><Image src="/images/icon/icon_footer_youtube.svg" width={40} height={40} alt={'youtube'} /></Link></li>
                  <li><Link href="/about"><Image src="/images/icon/icon_footer_snsx.svg" width={40} height={40} alt={'x'} /></Link></li>
                </ul>
              </li>
            </ul>
          </div>
          
          <ul className="flex gap-[40px]">
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.whatson.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.event")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.stories")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.neighborhood")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.press")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.lifestyle.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.all")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.shop")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.eat")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.wellness")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.culture")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.work.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.work.lifein")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.work.guest")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.work.leasing")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.about.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.about.faq")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.about.gettinghere")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.about.contact")}</Link></li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="flex justify-between items-center h-[82px] text-[#666]">
          <ul className="flex gap-[40px]">
            <li>
              <Link className="text-[#666] font-medium text-[16px]" href="/about">{t("footer.utilmenu.terms")}</Link>
            </li>
            <li className="relative pl-[41px] before:content-[''] before:block before:absolute before:left-0 before:top-[7px] before:w-[1px] before:h-[10px] before:bg-[#666]">
              <Link className="text-[#666] font-medium text-[16px]" href="/contact">{t("footer.utilmenu.privacy")}</Link>
            </li>
            <li className="relative pl-[41px] before:content-[''] before:block before:absolute before:left-0 before:top-[7px] before:w-[1px] before:h-[10px] before:bg-[#666]">
              <Link className="text-[#666] font-medium text-[16px]" href="/contact">{t("footer.utilmenu.videoterms")}</Link>
            </li>
          </ul>
          <p className="text-[#666] text-[14px]">{t("footer.utilmenu.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
