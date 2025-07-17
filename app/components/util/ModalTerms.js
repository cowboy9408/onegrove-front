"use client";
import { Modal } from "antd";
import Image from "next/image"; // Next.js Image 컴포넌트 사용 예시
import { useLocale, useTranslations } from "next-intl"; // dict 함수는 가정
import icoClose from "@images/icon/ic_close.svg";
import "../../(public)/[locale]/utils/policy.scss";
export default function TermsModal({
  open = false,
  onOk = () => {},
  onCancel = () => {},
}) {
  const dict = useTranslations();
  const currentLocale = useLocale();

  return (
    <Modal
      rootClassName="util-modal policy-wrap"
      title={
        <div className="w-full mx-[-20px] lg:mx-auto box-border">
          <h1 className="text-f28 font-bold text-center xl:text-f44 !mt-[20px] lg:!mt-[60px]">
            {dict("util.terms.title")}
          </h1>
          <p className="!text-f20 !text-themeBlack text-center font-bold lg:mt-10 xl:!text-f28">
            {dict("util.terms.subTitle")}
          </p>
        </div>
      }
      closable={{ "aria-label": "Custom Close Button" }}
      closeIcon={
        <Image
          src={icoClose}
          width={40}
          height={40}
          alt="close"
          className="lg:w-10 lg:h-10"
        />
      }
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      footer={null}
      width={{
        xs: "90%",
        sm: "80%",
        md: "70%",
        lg: "80%",
        xl: "1200px",
        xxl: "1200px",
      }}
    >
      <div className="mx-[-20px] lg:mx-auto">
        {currentLocale === "en" ? (
          <div>
            <section>
              <h4>Article 1 (Purpose)</h4>
              <p>
                These Terms of Use (hereinafter “Terms”) govern the rights,
                obligations, and responsibilities of users in connection with
                the use of the services (hereinafter “Services”) provided
                through the website operated by the property ONEGROVE, managed
                by IGIS Asset Management (hereinafter “ONEGROVE”), accessible at
                https://ONEGROVE.kr.
              </p>
            </section>

            <section>
              <h4>Article 2 (Effectiveness of Terms)</h4>
              <p>
                1. These Terms become effective upon being posted on the Service
                interface or by any other means through which they are made
                available to users.
                <br />
                2. ONEGROVE may amend these Terms from time to time, and such
                amended Terms shall become effective once posted in accordance
                with Paragraph 1.
                <br />
                3. Amended Terms shall, in principle, take effect from the date
                of their announcement unless otherwise specified.
                <br />
                4. Unless separately stipulated, notifications and
                communications specified elsewhere in these Terms shall follow
                the same method as stated above.
              </p>
            </section>

            <section>
              <h4>Article 3 (Governing Laws and Regulations)</h4>
              <p>
                Matters not stipulated in these Terms shall be governed by
                applicable laws and regulations.
              </p>
            </section>

            <section>
              <h4>Article 4 (Definitions)</h4>
              <p>The terms used in these Terms shall be defined as follows:</p>
              <p>
                1. User: Any individual or entity who uses the Services provided
                by ONEGROVE
                <br />
                2. Administrator: A person designated by ONEGROVE to manage and
                oversee the Services
                <br />
                3. Personal Information: Information pertaining to an
                individual, allowing identification of a specific person
              </p>
            </section>

            <section>
              <h4>Article 5 (Provision and Modification of Services)</h4>
              <p>
                1. ONEGROVE provides the following Services to users:
                <br />
                1) Business information services
                <br />
                2) Other services designated by ONEGROVE
                <br />
                2. ONEGROVE may modify the contents and the date of provision of
                the Services, and such changes will be notified to users as per
                Article 2.
              </p>
            </section>

            <section>
              <h4>Article 6 (Notices to Users)</h4>
              <p>
                1. ONEGROVE may send notices to specific users via the email
                address or contact details provided upon inquiry or service use.
                <br />
                2. Notices intended for a general audience may be substituted
                with a website announcement.
                <br />
                3. ONEGROVE shall not be held liable for any issues arising from
                users providing incorrect or outdated contact information.
              </p>
            </section>

            <section>
              <h4>Article 7 (Protection of Personal Information)</h4>
              <p>
                ONEGROVE strives to protect users’ personal information in
                accordance with relevant laws and its Privacy Policy.
              </p>
            </section>

            <section>
              <h4>Article 8 (Obligations of ONEGROVE)</h4>
              <p>
                1. ONEGROVE shall not disclose or distribute users’ personal
                information obtained through service provision to third parties
                without the user&#39;s prior consent, except in the following
                cases:
                <br />
                1) Where required by a government authority pursuant to legal
                regulations such as the Telecommunications Basic Act
                <br />
                2) Where needed for criminal investigation or upon request from
                the Korea Communications Standards Commission
                <br />
                2. Within the scope of Paragraph 1, ONEGROVE may compile and use
                statistical data of all or part of user information for business
                purposes and may transmit cookies to users&#39; devices through
                the Services. Users may refuse or adjust cookie settings via
                their browser settings.
              </p>
            </section>

            <section>
              <h4>Article 9 (User Obligations Regarding Use of Services)</h4>
              <p>
                1. Users must refrain from engaging in the following acts while
                using the Services:
                <br />
                1) Illegally using another person’s personal information
                <br />
                2) Reproducing, modifying, publishing, broadcasting, or
                distributing information obtained through the Services for
                purposes other than personal use without prior approval from
                ONEGROVE
                <br />
                3) Infringing on the copyrights or other rights of ONEGROVE or
                third parties
                <br />
                4) Posting or distributing obscene or offensive content in
                violation of public order or decency
                <br />
                5) Engaging in acts reasonably judged to be related to criminal
                activity
                <br />
                6) Defaming or causing harm to others
                <br />
                7) Violating applicable laws, regulations, or these Terms
                <br />
                2. Users shall comply with all legal provisions, these Terms,
                and any guidelines or notices issued by ONEGROVE.
                <br />
                3. Users shall not conduct business activities using the
                Services without prior consent from ONEGROVE. ONEGROVE shall not
                be held liable for any outcomes resulting from such unauthorized
                use.
              </p>
            </section>

            <section>
              <h4>Article 10 (User-Generated Content)</h4>
              <p>
                ONEGROVE is not responsible for any content posted or
                transmitted by users via the Services (including posts, uploads,
                emails, etc.) and may delete such content without prior notice
                if it falls under any of the following:
                <br />
                1) Defamatory or privacy-infringing content targeting others
                <br />
                2) Content that interferes with or threatens the stability of
                service operations
                <br />
                3) Content associated with criminal activities
                <br />
                4) Content that infringes on intellectual property rights
                <br />
                5) Content that exceeds the posting period set by ONEGROVE
                <br />
                6) Content violating any applicable laws or regulations
              </p>
            </section>

            <section>
              <h4>
                Article 11 (Rights and Responsibilities Regarding Content)
              </h4>
              <p>
                1. Copyrights and intellectual property rights of materials
                created by ONEGROVE belong to ONEGROVE.
                <br />
                2. Users shall not use, reproduce, transmit, publish, or
                otherwise exploit content owned by ONEGROVE for commercial
                purposes without prior written consent.
                <br />
                3. If ONEGROVE uses copyrighted material belonging to a user
                under mutual agreement, the user shall be notified.
                <br />
                4. If content posted by a user infringes upon the rights of
                ONEGROVE or a third party, or violates public order, ONEGROVE
                may delete it and notify the user.
                <br />
                5. Responsibility and ownership of user-generated content
                generally rest with the user. However, intellectual property and
                portrait rights for user-submitted content (e.g., ideas,
                manuscripts, photos) via the Services may be deemed transferred
                to ONEGROVE.
              </p>
            </section>

            <section>
              <h4>Article 12 (Availability of Services)</h4>
              <p>
                1. Services are available 24/7 throughout the year unless
                technical or operational disruptions occur. Service availability
                may be restricted in whole or in part due to system maintenance,
                facility issues, or force majeure.
                <br />
                2. ONEGROVE may divide the Services into segments and assign
                specific availability times for each.
              </p>
            </section>

            <section>
              <h4>Article 13 (Restriction of Use)</h4>
              <p>
                ONEGROVE may suspend a user’s access to Services without prior
                notice if the user engages in any of the following:
                <br />
                1) Using another person’s personal information
                <br />
                2) Intentionally disrupting the operation of the Services
                <br />
                3) Distributing content contrary to public order or decency
                <br />
                4) Using the Services maliciously or for public harm
                <br />
                5) Damaging others&#39; reputations or causing harm
                <br />
                6) Violating these Terms or applicable laws
              </p>
            </section>

            <section>
              <h4>Article 14 (Disclaimer)</h4>
              <p>
                1. ONEGROVE is exempt from liability in cases where the
                provision of Services is hindered due to national emergencies,
                power outages, technical issues, or service overloads.
                <br />
                2. ONEGROVE is not responsible for the reliability or accuracy
                of information posted by users.
                <br />
                3. ONEGROVE is not liable for damages caused by users’ reliance
                on materials provided without verification.
              </p>
            </section>

            <section>
              <h4>Article 15 (Jurisdiction)</h4>
              <p>
                In the event of a legal dispute arising from the use of the
                Services, the court with jurisdiction over the plaintiff&#39;s
                location shall have exclusive jurisdiction.
              </p>
            </section>

            <section>
              <h4>Email Policy – Refusal of Unauthorized Email Collection</h4>
              <p>
                ONEGROVE strictly prohibits the unauthorized collection of email
                addresses posted on this website.
                <br />
                Any attempt to collect such information using email-harvesting
                programs or other technical devices is in violation of the
                Information and Communications Network Act and may be subject to
                criminal penalties.
              </p>
            </section>
          </div>
        ) : (
          <div>
            <section>
              <h4>제1조 (목적)</h4>
              <p>
                본 약관은 이지스자산운용 주식회사의 자산 원그로브(이하
                “원그로브”)가 운영하는 웹사이트 ‘https://onegrove.kr/’에서
                제공하는 서비스(이하 &#34;서비스&#34;)를 이용함에 있어 원그로브
                이용자의 권리, 의무 및 책임사항 등을 규정함을 목적으로 합니다.
              </p>
            </section>

            <section>
              <h4>제2조 (약관의 효력)</h4>
              <p>
                1. 본 약관은 서비스 화면에 게시하거나 기타의 방법으로 이용자에게
                공지함으로써 효력을 발생합니다.
                <br />
                2. 원그로브는 이 약관을 수시로 개정할 수 있으며, 개정된 내용은
                제1항과 같은 방법으로 공지함으로써 효력을 발생합니다.
                <br />
                3. 본 조의 규정에 의한 변경된 약관(이하 “변경약관”)은 원칙적으로
                그 효력 발생일로부터 유효합니다.
                <br />
                4. 본 조의 고지방법은, 이 약관에서 달리 규정하지 않는 한, 이
                약관의 각 조항에서 규정하는 통보 또는 통지의 경우에 이를
                준용합니다.
              </p>
            </section>

            <section>
              <h4>제3조 (약관 외 준칙)</h4>
              <p>
                이 약관에 규정되지 않은 사항이 관련법령에 규정되어 있는 경우 그
                규정에 따라 적용될 수 있습니다.
              </p>
            </section>

            <section>
              <h4>제4조 (용어의 정의)</h4>
              <p>이 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
              <p>
                1. 이용자 : 원그로브가 제공하는 서비스를 이용하는 자<br />
                2. 관리자 : 서비스의 전반적인 관리와 원활한 운영을 위하여
                원그로브가 선정한 자<br />
                3. 개인정보 : 개인에 관한 정보로서 특정한 개인을 알아볼 수 있는
                정보
              </p>
            </section>

            <section>
              <h4>제5조 (서비스의 제공 및 변경)</h4>
              <p>
                1. 원그로브는 이용자에게 아래와 같은 서비스를 제공합니다.
                <br />
                &nbsp;&nbsp;&nbsp;1) 사업정보 제공서비스
                <br />
                &nbsp;&nbsp;&nbsp;2) 기타 원그로브가 정하는 서비스
                <br />
                2. 원그로브는 변경될 서비스의 내용 및 제공일자를 제2조에서 정한
                방법으로 이용자에게 통지하고, 제1항의 서비스를 변경하여 제공할
                수 있습니다.
              </p>
            </section>

            <section>
              <h4>제6조 (이용자에 대한 통지)</h4>
              <p>
                1. 원그로브는 특정 이용자에 대한 통지를 하는 경우 이용자가 신청
                시 기재한 메일주소, 연락처를 이용할 수 있습니다.
                <br />
                2. 원그로브는 불특정다수 이용자에 대한 통지를 하는 경우
                웹사이트에 사전 게시함으로써 개별 통지에 갈음할 수 있습니다.
                <br />
                3. 원그로브는 이용자가 개별 통지를 받을 수 있는 연락처 등을 잘못
                기재함으로써 발생한 문제에 대하여 책임이 없습니다.
              </p>
            </section>

            <section>
              <h4>제7조 (이용자의 개인정보보호)</h4>
              <p>
                원그로브는 관련 법률 및 원그로브가 정하는 개인정보처리방침에
                정한 바에 따라 이용자의 개인정보를 보호하기 위하여 노력합니다.
              </p>
            </section>

            <section>
              <h4>제8조 (원그로브의 의무)</h4>
              <p>
                1. 원그로브는 서비스 제공과 관련하여 취득한 이용자의 개인정보를
                본인의 사전 승낙 없이 타인에게 공개 또는 배포할 수 없습니다.
                다만, 다음 각호의 1에 해당하는 경우는 예외입니다.
                <br />
                &nbsp;&nbsp;&nbsp;1) 전기통신기본법 등 법률의 규정에 의해
                국가기관의 요구가 있는 경우
                <br />
                &nbsp;&nbsp;&nbsp;2) 범죄에 대한 수사상의 목적이 있거나
                정보통신윤리위원회의 요청이 있는 경우
                <br />
                2. 제1항의 범위 내에서, 원그로브는 업무와 관련하여 이용자 전체
                또는 일부의 개인 정보에 관한 통계 자료를 작성하여 이를 사용할 수
                있고, 서비스를 통하여 이용자의 컴퓨터 쿠키를 전송할 수 있습니다.
                이 경우 이용자는 쿠키의 수신을 거부하거나 쿠키의 수신에 대하여
                경고하도록 사용하는 컴퓨터의 브라우저의 설정을 변경할 수
                있습니다.
              </p>
            </section>

            <section>
              <h4>제9조 (서비스 전반에 관한 이용자의 의무)</h4>
              <p>
                1. 이용자는 서비스 이용 시 다음 각 호의 행위를 하지 않아야
                합니다.
                <br />
                &nbsp;&nbsp;&nbsp;1) 다른 이용자의 개인정보를 부정하게 사용하는
                행위
                <br />
                &nbsp;&nbsp;&nbsp;2) 서비스에서 얻은 정보를 원그로브의 사전승낙
                없이 이용자의 이용 외의 목적으로 복제하거나 이를 변경, 출판 및
                방송 등에 사용하거나 타인에게 제공하는 행위
                <br />
                &nbsp;&nbsp;&nbsp;3) 원그로브의 저작권, 타인의 저작권 등 기타
                권리를 침해하는 행위
                <br />
                &nbsp;&nbsp;&nbsp;4) 원그로브의 정책, 공공질서 및 미풍양속에
                위반되는 내용의 정보, 문장, 도형 등을 게시, 공개하거나 타인에게
                유포하는 행위
                <br />
                &nbsp;&nbsp;&nbsp;5) 범죄와 결부된다고 객관적으로 판단되는 행위
                <br />
                &nbsp;&nbsp;&nbsp;6) 타인의 명예를 훼손하거나 불이익을 주는 행위
                <br />
                &nbsp;&nbsp;&nbsp;7) 기타 관계법률 및 이 약관을 위배하는 행위
                <br />
                2. 이용자는 관계법령, 이 약관에서 규정하는 사항, 서비스 이용안내
                및 주의사항 등 원그로브가 공지하는 사항을 준수하여야 합니다.
                <br />
                3. 이용자는 원그로브의 사전승낙 없이는 서비스를 이용하여
                영업활동을 할 수 없으며, 그 영업활동으로 인하여 발생된 결과에
                대하여 원그로브는 어떠한 책임도 지지 않습니다.
              </p>
            </section>

            <section>
              <h4>제10조 (이용자의 게시물)</h4>
              <p>
                원그로브는 이용자가 본 서비스를 통하여 게시, 게재, 전자메일 또는
                달리 전송한 내용물에 대하여 책임을 지지 않으며, 다음 각호의 1에
                해당한다고 판단되는 경우에 사전 통지 없이 삭제할 수 있습니다.
                <br />
                <br />
                &nbsp;&nbsp;&nbsp;1) 다른 이용자나 타인을 비방하거나,
                프라이버시를 침해하거나, 중상모략으로 명예를 손상시키는 내용인
                경우
                <br />
                &nbsp;&nbsp;&nbsp;2) 서비스의 안정적인 운영에 지장을 주거나 줄
                우려가 있는 경우
                <br />
                &nbsp;&nbsp;&nbsp;3) 범죄적 행위에 관련된다고 인정되는 내용일
                경우
                <br />
                &nbsp;&nbsp;&nbsp;4) 원그로브의 지적재산권, 타인의 지적재산권 등
                기타 권리를 침해하는 내용인 경우
                <br />
                &nbsp;&nbsp;&nbsp;5) 원그로브에서 규정한 게시기간을 초과한 경우
                <br />
                &nbsp;&nbsp;&nbsp;6) 기타 관계법령에 위반된다고 판단되는 경우
              </p>
            </section>

            <section>
              <h4>제11조 (게시물에 대한 권리 및 책임)</h4>
              <p>
                1. 원그로브가 작성한 저작물에 대한 저작권 기타 지적재산권은
                원그로브에 귀속합니다.
                <br />
                2. 이용자는 원그로브의 서비스를 이용함으로써 얻는 정보 중
                원그로브에게 지적재산권이 귀속된 정보를 원그로브의 사전 승낙
                없이 복제, 송신, 출판, 배포, 방송 기타 방법에 의하여
                영리목적으로 이용하거나 제3자에게 이용하게 하여서는 안됩니다.
                <br />
                3. 원그로브는 약정에 따라 이용자에게 귀속된 저작권을 사용하는
                경우 당해 이용자에게 통보합니다.
                <br />
                4. 이용자가 게시한 저작물이 원그로브 또는 제3자의 권리를
                침해하거나 공서양속에 반한다고 볼 합리적인 사유가 있는 경우,
                원그로브는 이를 임의로 삭제할 수 있고 이를 이용자에게
                통보합니다.
                <br />
                5. 게시물에 대한 권리와 책임은 원칙적으로 게시자에게 있습니다.
                다만, 서비스를 통하여 제출된 이용자의 아이디어, 원고, 사진 등에
                대한 저작권, 초상권 등은 원그로브에 귀속됩니다.
              </p>
            </section>

            <section>
              <h4>제12조 (서비스 이용시간)</h4>
              <p>
                1. 서비스는 원그로브의 업무상 또는 기술상의 장애, 기타 특별한
                사유가 없는 한 연중무휴, 1일 24시간 이용할 수 있습니다. 다만,
                설비의 점검 등 원그로브가 필요한 경우 또는 설비의 장애, 서비스
                이용의 폭주 등 불가항력으로 인하여 서비스 이용에 지장이 있는
                경우 예외적으로 서비스 이용의 전부 또는 일부에 대하여 제한할 수
                있습니다.
                <br />
                2. 원그로브는 서비스를 일정범위로 분할하여 각 범위 별로
                이용가능시간을 별도로 정할 수 있습니다.
              </p>
            </section>

            <section>
              <h4>제13조 (이용제한)</h4>
              <p>
                원그로브는 이용자가 다음 각호의 1에 해당하는 행위를 하였을 경우
                사전통지 없이 서비스 이용을 중지시킬 수 있습니다.
                <br />
                <br />
                &nbsp;&nbsp;&nbsp;1) 타인의 개인정보를 도용한 경우
                <br />
                &nbsp;&nbsp;&nbsp;2) 서비스 운영을 고의로 방해한 경우
                <br />
                &nbsp;&nbsp;&nbsp;3) 공공질서 및 미풍양속에 저해되는 내용을
                고의적으로 유포시킨 경우
                <br />
                &nbsp;&nbsp;&nbsp;4) 공익을 저해할 목적이나 악의적 의도로
                서비스를 이용하는 경우
                <br />
                &nbsp;&nbsp;&nbsp;5) 타인의 명예를 손상시키거나 불이익을 주는
                행위를 한 경우
                <br />
                &nbsp;&nbsp;&nbsp;6) 기타 이 약관 등 원그로브가 정한
                이용조건이나 관계법률에 위반한 경우
              </p>
            </section>

            <section>
              <h4>제14조 (면책조항)</h4>
              <p>
                1. 원그로브는 국가비상사태, 정전, 서비스 설비의 장애, 또는
                서비스 이용의 폭주, 기타 사유 등으로 정상적인 서비스를 제공할 수
                없는 경우 서비스 제공에 관한 책임이 면제됩니다.
                <br />
                2. 원그로브는 이용자가 웹사이트 등에 게재한 정보, 자료 등의
                신뢰도, 정확성에 대하여 책임을 지지 않습니다.
                <br />
                3. 원그로브는 서비스에서 제공하는 자료를 이용자가 확인하지 않고
                이용하여 입은 손해에 대하여는 책임을 지지 않습니다.
              </p>
            </section>

            <section>
              <h4>제15조 (관할 법원)</h4>
              <p>
                서비스 이용과 관련하여 발생한 분쟁에 대해 소송이 제기될 경우
                원고 소재지의 법원을 관할법원으로 합니다.
              </p>
            </section>

            <section className="mt-10 border-t border-themeLGrey pt-10">
              <h4>
                Email Policy
                <br />
                이메일무단수집거부
              </h4>
              <p>
                원그로브는 공식적으로 허가되지 않은 이메일 무단수집을
                거부합니다.
                <br />본 웹사이트에 게시된 이메일 주소가 전자우편 수집
                프로그램이나 그 밖의 기술적 장치를 이용하여 무단으로 수집되는
                것을 거부하며, 이를 위반시 정보통신망법에 의해 처벌됩니다.
              </p>
            </section>
          </div>
        )}
      </div>
    </Modal>
  );
}
