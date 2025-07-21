import { Modal } from "antd";
import Image from "next/image"; // Next.js Image 컴포넌트 사용 예시
import { useLocale, useTranslations } from "next-intl"; // dict 함수는 가정
import icoClose from "@images/icon/ic_close.svg";
const PrivacyModal = ({
  open = false,
  onOk = () => {},
  onCancel = () => {},
}) => {
  const dict = useTranslations();
  const currentLocale = useLocale();

  return (
    <Modal
      rootClassName="util-modal policy-wrap"
      title={
        <div className="w-full mx-[-20px] lg:mx-auto box-border">
          <h1 className="text-f28 font-bold text-center xl:text-f44 !mt-[20px] lg:!mt-[60px]">
            {dict("util.privacy.title")}
          </h1>
          <p className="!text-f20 !text-themeBlack text-center font-bold lg:mt-10 xl:!text-f28">
            {dict("util.privacy.subTitle")}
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
              <p>
                IGIS Asset Management (“the Company”) is committed to
                safeguarding users’ personal information. In accordance with
                Article 30 of the Personal Information Protection Act, this
                Privacy Policy is disclosed to ensure transparency and ease of
                access for users at all times.
              </p>
            </section>

            <section>
              <h4>1. Collection and Use of Personal Information</h4>
              <p>
                ① The Company collects and uses personal information when users
                make inquiries regarding estimates, tours, or consultations.
                <br />
                &nbsp;&nbsp;- Purpose of Collection: User identification,
                service provision, and customer support
                <br />
                &nbsp;&nbsp;- Items Collected: Name, mobile phone number, email
                address
                <br />
                &nbsp;&nbsp;- Retention Period: 90 days from the completion date
                of the relevant service
                <br />② Notwithstanding the above, the Company may retain
                personal information for a certain period as required by
                applicable laws and regulations.
              </p>
            </section>

            <section>
              <h4>2. Outsourcing of Personal Information Processing</h4>
              <p>
                ① The Company may outsource certain personal information
                processing tasks to third parties to ensure smooth service
                operations. The outsourced entities and details of such tasks
                are as follows:
              </p>
              <table border="1" className="hidden lg:table">
                <tbody>
                <tr>
                  <th className="!text-f12 lg:!text-f16">Entrusted Company</th>
                  <td className="!text-f12 lg:!text-f16">CBRE</td>
                  <th className="!text-f12 lg:!text-f16">Task Description</th>
                  <td className="!text-f12 lg:!text-f16">Leasing consulting services</td>
                </tr>
                </tbody>
              </table>

              <table border="1" className="lg:hidden table">
                <tbody>
                <tr>
                  <th className="!text-f12 lg:!text-f16 border-b border-themeGrayCC">Entrusted Company</th>
                  <td className="!text-f12 lg:!text-f16">CBRE</td>
                </tr>
                <tr>
                  <th className="!text-f12 lg:!text-f16">Task Description</th>
                  <td className="!text-f12 lg:!text-f16">Leasing consulting services</td>
                </tr>
                </tbody>
              </table>
              <p>
                ② Any changes in the outsourced entities or entrusted tasks will
                be disclosed without delay via this Privacy Policy, and
                appropriate supervision will be conducted in accordance with
                relevant laws.
              </p>
            </section>

            <section>
              <h4>
                3. Provision and Sharing of Personal Information with Third
                Parties
              </h4>
              <p>
                The Company processes users’ personal information only within
                the specified scope and will not provide it to third parties
                without the user’s consent, unless required by law or under
                exceptional circumstances as stipulated by relevant legislation.
              </p>
            </section>

            <section>
              <h4>
                4. Rights of Users and Legal Representatives & How to Exercise
                Them
              </h4>
              <p>
                ① Users may exercise the following rights at any time in
                relation to their personal information:
                <br />
                &nbsp;&nbsp;- Request to view personal information
                <br />
                &nbsp;&nbsp;- Request correction of errors
                <br />
                &nbsp;&nbsp;- Request deletion
                <br />
                &nbsp;&nbsp;- Request suspension of processing
                <br />
                ② These rights may be exercised via written request, phone, or
                email. The Company will process such requests within 10 business
                days in accordance with internal procedures. (However, this
                excludes information that must be retained under applicable
                law.)
                <br />
                ③ If a user requests correction or deletion of personal
                information due to an error, the Company will not use or provide
                that information until the correction or deletion is completed.
                <br />④ The above rights may also be exercised by a user’s legal
                representative or authorized agent.
              </p>
            </section>

            <section>
              <h4>5. Destruction of Personal Information</h4>
              <p>
                ① The Company promptly destroys personal information once the
                retention period expires or the processing purpose has been
                fulfilled.
                <br />
                ② If the user has consented to a specific retention period, or
                if personal information must be retained under other laws even
                after the purpose has been fulfilled, such information will be
                securely stored in a separate database or storage location.
                <br />③ Electronically stored personal information is destroyed
                in an unrecoverable manner, while printed documents are shredded
                or incinerated.
              </p>
            </section>

            <section>
              <h4>
                6. Measures to Ensure the Security of Personal Information
              </h4>
              <p>
                The Company takes the following technical and administrative
                measures to prevent loss, theft, leakage, alteration, or damage
                of personal information:
                <br />
                &nbsp;&nbsp;- Administrative Measures: Establishment and
                implementation of internal management plans, regular employee
                training
                <br />
                &nbsp;&nbsp;- Technical Measures: Access control for personal
                information processing systems, installation of access control
                systems, encryption of unique identification information,
                security software installation
                <br />
                &nbsp;&nbsp;- Physical Measures: Access control to server rooms
                and physical storage areas
              </p>
            </section>

            <section>
              <h4>7. Use of Cookies and Related Information</h4>
              <p>
                ① The Company uses cookies to provide personalized services by
                storing and retrieving user information.
                <br />
                ② Cookies are small text files sent by the server to the user’s
                browser, stored on the user&#39;s computer.
                <br />
                &nbsp;&nbsp;- Purpose: To analyze visit patterns, popular search
                terms, and secure log-ins to provide optimized services.
                <br />
                &nbsp;&nbsp;- Cookie Management: Users may refuse cookie storage
                by adjusting browser settings via Tools &gt; Internet Options
                &gt; Privacy menu.
                <br />
                &nbsp;&nbsp;- Note: Disabling cookies may limit the
                functionality of certain customized services.
              </p>
            </section>

            <section>
              <h4>8. Contact for Inquiries and Reporting of Infringements</h4>
              <p>
                ① The Company designates the following person and department to
                protect personal information and handle related complaints:
                <br />
              </p>
              <ul className="bullet-list">
                <li className="!text-f12 lg:!text-f16">Privacy Officer: Sue Lee</li>
                <li className="!text-f12 lg:!text-f16">Department: CBRE Marketing</li>
                <li className="!text-f12 lg:!text-f16">Phone: +82-10-3994-8390</li>
                <li className="!text-f12 lg:!text-f16">Email: sue.lee3@cbre.com</li>
              </ul>
              <p>
                * Inquiries will be directed to the department in charge of
                privacy protection.
              </p>
              <p>
                ② For further consultation or to report a breach, you may
                contact the following government agencies:
              </p>
              <p>
                &nbsp;&nbsp;- Personal Information Infringement Report Center:
                118 / http://privacy.kisa.or.kr
                <br />
                &nbsp;&nbsp;- Supreme Prosecutors’ Office Cybercrime Division:
                1301 / http://www.spo.go.kr
                <br />
                &nbsp;&nbsp;- Cyber Investigation Department, National Police
                Agency: 182 / http://ecrm.cyber.go.kr/
                <br />
                &nbsp;&nbsp;- Personal Information Dispute Mediation Committee:
                1833-6972 / https://www.kopico.go.kr/
              </p>
            </section>

            <section>
              <h4>9. Duty to Notify</h4>
              <p>
                ① If any additions, deletions, or modifications are made to this
                Privacy Policy, such changes will be announced on the Company’s
                website or via email at least 7 days in advance (or 30 days in
                advance for significant changes).
                <br />
                Effective Date of Notice and Implementation: June 30, 2025
              </p>
            </section>
          </div>
        ) : (
          <div>
            <section>
              <h4>개인정보 처리방침</h4>
              <p>
                이지스자산운용 주식회사(이하 ‘회사’라고 합니다)는 이용자의
                개인정보를 안전하게 관리하고 있으며, 이용자가 언제든지 쉽게
                확인할 수 있도록 「개인정보 보호법」 제30조에 따라 개인정보
                처리방침을 공개하고 있습니다.
              </p>
            </section>

            <section>
              <h4>1. 개인정보의 수집 ∙ 이용</h4>
              <p>
                ① 회사가 견적조회, 투어, 상담 문의 시 수집 ∙ 이용하는 개인정보는
                다음과 같습니다.
                <br />
                - 수집 목적 : 회원 식별, 서비스 제공 및 응대
                <br />
                - 수집 항목 : 성명, 휴대폰번호, 이메일주소
                <br />
                - 보유 및 이용기간 : 해당 서비스 완료일로부터 90일
                <br />② 다만, 회사는 위에서 정한 보유 ∙ 이용 기간에도 불구하고
                관련 법령에 따라 개인정보를 일정기간 보유합니다.
              </p>
            </section>

            <section>
              <h4>2. 개인정보처리의 위탁</h4>
              <p>
                ① 회사는 원활한 서비스 제공을 위하여 개인정보 처리 업무를 위탁할
                수 있습니다. 회사가 이용자의 개인정보를 위탁하는 업체 및 업무의
                내용은 아래와 같습니다.
              </p>
              <table border="1" className="hidden lg:table">
                <tbody>
                  <tr>
                    <th className="!text-f12 lg:!text-f16">업체명</th>
                    <td className="!text-f12 lg:!text-f16">CBRE</td>
                    <th className="!text-f12 lg:!text-f16">위탁업무의 내용</th>
                    <td className="!text-f12 lg:!text-f16">임대 컨설팅 권한의 부여</td>
                  </tr>
                </tbody>
              </table>
              <table border="1" className="lg:hidden table">
                <tbody>
                <tr>
                  <th className="!text-f12 lg:!text-f16 border-b border-themeGrayCC">업체명</th>
                  <td className="!text-f12 lg:!text-f16">CBRE</td>
                </tr>
                <tr>
                  <th className="!text-f12 lg:!text-f16">위탁업무의 내용</th>
                  <td className="!text-f12 lg:!text-f16">임대 컨설팅 권한의 부여</td>
                </tr>
                </tbody>
              </table>
              <p>
                ② 회사는 개인정보 처리 업무위탁이 변경되는 경우 지체없이 본
                개인정보처리방침을 통하여 수탁자에게 알리고, 관련 법령 등에
                의거하여 감독 등을 진행합니다.
              </p>
            </section>

            <section>
              <h4>3. 개인정보 제3자 제공 및 공유</h4>
              <p>
                회사는 이용자의 개인정보를 명시한 범위 내에서만 처리하며,
                정보주체의 동의, 법률의 특별한 규정에 해당하는 경우에만
                개인정보를 제3자에게 제공합니다.
              </p>
            </section>

            <section>
              <h4>4. 이용자 및 법정대리인의 권리 ∙ 의무 및 행사방법</h4>
              <p>
                ① 이용자는 회사에 대해 언제든지 다음 각 호의 개인정보 보호 관련
                권리를 행사할 수 있습니다.
                <br />
                - 개인정보 열람 요구
                <br />
                - 오류 등이 있을 경우 정정 요구
                <br />
                - 삭제 요구
                <br />
                - 처리 정지 요구
                <br />
                ② 위 권리 행사는 회사에 대해 서면, 전화, 전자우편 등을 통하여
                하실 수 있으며 회사는 내부 절차에 따라 영업일 10일 이내
                처리하도록 하겠습니다. (단, 관련 법령에 따라 일정기간 보관이
                필요한 정보는 제외)
                <br />
                ③ 이용자가 개인정보의 오류 등에 대한 정정 또는 삭제를 요구한
                경우에는 회사는 정정 또는 삭제를 완료할 때까지 당해 개인정보를
                이용하거나 제공하지 않습니다.
                <br />④ 위 권리 행사는 이용자의 법정대리인이나 위임을 받은 자 등
                대리인을 통하여 하실 수 있습니다.
              </p>
            </section>

            <section>
              <h4>5. 개인정보의 파기</h4>
              <p>
                ① 회사는 개인정보 보유기간의 경과, 처리 목적 달성 등 개인정보가
                불필요하게 되었을 때에는 지체없이 개인정보를 파기합니다.
                <br />
                ② 이용자로부터 동의 받은 개인정보 보유기간이 경과하거나 처리
                목적이 달성되었음에도 불구하고 다른 법령에 따라 개인정보를 계속
                보존하여야 하는 경우에는, 해당 개인정보를 별도의
                데이터베이스(DB)로 옮기거나 보관장소를 달리하여 보존합니다.
                <br />③ 회사는 전자적 파일 형태로 기록 ∙ 저장된 개인정보는
                기록을 재생할 수 없도록 파기하며, 종이 문서에 기록 ∙ 저장된
                개인정보는 분쇄기로 분쇄하거나 소각하여 파기합니다.
              </p>
            </section>

            <section>
              <h4>6. 개인정보의 안전성 확보조치</h4>
              <p>
                회사는 이용자의 개인정보를 취급함에 있어 개인정보가 분실, 도난,
                누출, 변조 또는 훼손되지 않도록 안전성 확보를 위하여 기술적,
                관리적 측면에서 다음 각 호와 같은 적절한 보호조치를 이행하고
                있습니다.
                <br />
                - 관리적 조치 : 내부관리계획 수립․시행, 정기적 직원 교육 등
                <br />
                - 기술적 조치 : 개인정보처리시스템 등의 접근권한 관리,
                접근통제시스템 설치, 고유식별정보 등의 암호화, 보안프로그램 설치
                <br />- 물리적 조치 : 자료가 저장된 전산실(서버실) 접근통제
              </p>
            </section>

            <section>
              <h4>
                7. 개인정보 자동 수집 장치의 설치∙운영 및 거부에 관한 사항
              </h4>
              <p>
                ① 회사는 이용자에게 개별적인 맞춤서비스를 제공하기 위해
                이용정보를 저장하고 수시로 불러오는 ‘쿠키(cookie)’를 사용합니다.
                <br />
                ② 쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의
                브라우저에게 보내는 아주 작은 텍스트 파일로서 이용자의 컴퓨터에
                저장됩니다.
                <br />
                - 쿠키의 사용목적 : 이용자가 방문한 각 서비스와 웹 사이트들에
                대한 방문 및 이용형태, 인기 검색어, 보안접속 여부, 등을 파악하여
                이용자에게 최적화된 정보 제공을 위해 사용됩니다.
                <br />
                - 쿠키의 설치 ∙ 운영 및 거부 : 웹브라우저 상단의 도구 &gt;
                인터넷 옵션 &gt; 개인정보 메뉴의 옵션 설정을 통해 쿠키 저장을
                거부 할 수 있습니다.
                <br />- 쿠키 저장을 거부할 경우 맞춤형 서비스 이용에 어려움이
                발생할 수 있습니다.
              </p>
            </section>

            <section>
              <h4>8. 민원 등 담당자 및 권익침해 구제</h4>
              <p>
                ① 회사는 고객의 개인정보를 보호하고 개인정보와 관련한 불만을
                처리하기 위하여 아래와 같이 관련 부서 및 개인정보보호책임자를
                지정하고 있습니다.
                <br />
                - 개인정보보호책임자
                <br />
              </p>
              <ul className="bullet-list">
                <li className="!text-f12 lg:!text-f16">성명 : 이수연</li>
                <li className="!text-f12 lg:!text-f16">담당부서 : CBRE 마케팅</li>
                <li className="!text-f12 lg:!text-f16">전화 : 010-3994-8390</li>
                <li className="!text-f12 lg:!text-f16">이메일 : sue.lee3@cbre.com</li>
              </ul>
              <p>
                * 개인정보 보호 담당부서로 연결됩니다.
                <br />
              </p>
              <p>
                ② 기타 개인정보에 관한 상담이 필요한 경우에는 회사의 위
                전자우편으로 문의하실 수 있으며, 국가기관에 신고나 상담이 필요한
                경우에는 아래의 연락처에 문의하셔서 도움을 받으실 수 있습니다.
                <br />
                - 개인정보침해신고센터 : 118 / http://privacy.kisa.or.kr
                <br />
                - 대검찰청 사이버범죄수사단 : 1301 / http://www.spo.go.kr
                <br />
                - 경찰청 사이버수사국 : 182 / http://ecrm.cyber.go.kr/
                <br />- 개인정보분쟁조정위원회 : 1833-6972 /
                https://www.kopico.go.kr/
              </p>
            </section>

            <section>
              <h4>9. 고지의 의무</h4>
              <p>
                ① 개인정보 처리방침 내용의 추가, 삭제 및 수정이 있을 시에는 개정
                최소 7일 전(단, 중요한 내용 변경의 경우 30일 전)부터 회사가
                운영하는 사이트 또는 이메일을 통해 고지할 것입니다.
                <br />
                고지 및 시행 일자: 2025. 6. 30.
              </p>
            </section>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default PrivacyModal;
