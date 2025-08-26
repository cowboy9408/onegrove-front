"use client";
import React, { useState, useEffect } from "react";
import { Input, DatePicker, Select, Radio, Checkbox, Modal } from "antd";
import { Link } from "@/i18n/routing";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useTranslations, useLocale } from "next-intl";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import ModalPrivacy from "@/app/components/util/ModalPrivacy";
import ModalTerms from "@/app/components/util/ModalTerms";
import Loading from "@/app/components/common/loading";
import Operating4 from "@/app/components/guestservice/Operating4";
import dayjs from "dayjs";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";
import selectArrow from "@images/icon/icon-20-select-arrow.svg";
import selectArrowMo from "@images/icon/icon-18-select-arrow.svg";
import icoNotice from "@images/icon/ic_notice.svg";
import icoClose from "@images/icon/ic_close.svg";
import eyeOff from "@images/icon/ico-visibility_off.svg";
import eyeOn from "@images/icon/ico-visibility_on.svg";
import "./style.scss";
import Image from "next/image";

dayjs.extend(isSameOrBefore);
const { Option } = Select;
const { TextArea } = Input;

export default function JoinForm({ dict }) {
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const today = dayjs();
  const router = useRouter(); 
  const currentLocale = useLocale();
  const [user, setUser] = useState(null);
  const [buildingList, setBuildingList] = useState(null);
  const [officeList, setOfficeList] = useState(null);
  const [authNumber, setAuthNumber] = useState(null);
  const [authCheck, setAuthCheck] = useState(false);
  const [authCheckNumber, setAuthCheckNumber] = useState(0);
  const [isAuthApplied, setIsAuthApplied] = useState(false);

  // 카운트다운 관련 상태
  const [showTimer, setShowTimer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5분 = 300초
  const [timerId, setTimerId] = useState(null);
  const [agreement, setAgreement] = useState("N");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUsernameChecked, setIsUsernameChecked] = useState(false);

  const [formData, setFormData] = useState({
    companyId: null,
    name: null,
    username: null,
    gender: "M",
    password: null,
    passwordConfirm: null,
    email: null,
    tel: null,
  });

  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [isComposing, setIsComposing] = useState(false);
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    if (isComposing) {
      // 조합 중에는 그대로 입력
      // setFormData({ ...formData, userName: value });
    } else {
      // 조합이 끝난 후에만 필터 적용
      // setFormData({
      //   ...formData,
      //   userName: value.replace(/[^가-힣a-zA-Z0-9\s]/g, ""),
      // });
    }
  };

  const handleChangeName = (e) => {
    const value = e.target.value;
    if (isComposing) {
      // 조합 중에는 그대로 입력
      setFormData({ ...formData, name: value });
    } else {
      // 조합이 끝난 후에만 필터 적용
      setFormData({
        ...formData,
        name: value.replace(/[^가-힣a-zA-Z\s]/g, ""), // 숫자 제외
      });
    }
  };

  const handleChangeUsername = (e) => {
    const value = e.target.value;

    if (isComposing) {
      setFormData({ ...formData, username: value });
      return;
    }

    // 영문 소문자 + 숫자만 허용
    const raw = value.replace(/[^a-z0-9]/g, "");
    setFormData({ ...formData, username: raw });

    // 아이디가 바뀌면 중복확인 상태 해제
    setIsUsernameChecked(false);

    // 안내 문구 세팅
    if (!raw) {
      setUsernameError("");
    } else if (!/^[a-z0-9]+$/.test(raw)) {
      setUsernameError("아이디는 영문 소문자와 숫자만 가능합니다.");
    } else if (!/^[a-z0-9]{5,20}$/.test(raw)) {
      setUsernameError("아이디는 5~20자여야 합니다.");
    } else {
      setUsernameError("");
    }
  };

  const handleChangePassword = (e) => {
    const value = e.target.value;
    // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
    const filteredValue = value.replace(
      /[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g,
      "",
    );
    if (filteredValue.length <= 16) {
      setFormData({ ...formData, password: filteredValue });
    }
  };

  const handleChangePasswordConfirm = (e) => {
    const value = e.target.value;
    // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
    const filteredValue = value.replace(
      /[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g,
      "",
    );
    if (filteredValue.length <= 16) {
      setFormData({ ...formData, passwordConfirm: filteredValue });
    }
  };

  const emailRegex = /[^가-힣a-zA-Z0-9@._\-]/g;

  const handleChangeEmail = (e) => {
    const value = e.target.value;
    if (isComposing) {
      // 조합 중엔 가공 없이 저장
      setFormData({ ...formData, email: value });
    } else {
      // 조합이 끝난 후 정제
      setFormData({
        ...formData,
        email: value.replace(emailRegex, "").replace(/\s/g, ""),
      });
    }
  };

  const handleCompositionEnd = (e) => {
    setIsComposing(false);
    const value = e.target.value;
    setFormData({
      ...formData,
      email: value.replace(emailRegex, "").replace(/\s/g, ""),
    });
  };

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims) {
        setUser(claims);
      }
    }
  }, [hasHydrated, accessToken]);

  useEffect(() => {
    mutateOfficeList();
  }, []);

  useEffect(() => {
    console.log(formData, isFormValid, agreement);
  }, [formData, agreement]);

  // 타이머 관련 함수들
  const startCountdown = () => {
    setShowTimer(true);
    setTimeLeft(300); // 5분 = 300초

    const id = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          // 시간 만료
          clearInterval(id);
          resetAuthState();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    setTimerId(id);
  };

  const stopCountdown = () => {
    if (timerId) {
      clearInterval(timerId);
      setTimerId(null);
    }
    setShowTimer(false);
    setTimeLeft(300);
  };

  const resetAuthState = () => {
    setAuthCheck(false);
    setAuthNumber(null);
    setAuthCheckNumber(0);
    setShowTimer(false);
    setTimeLeft(300);
    if (timerId) {
      clearInterval(timerId);
      setTimerId(null);
    }
  };

  // 시간 포맷팅 함수 (초 -> mm:ss)
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  // 컴포넌트 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      if (timerId) {
        clearInterval(timerId);
      }
    };
  }, [timerId]);

  const logout = () => {
    try {
      useAuthStore.getState().removeAccessToken();
      // onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const mutateOfficeList = async () => {
    try {
      const res = await _axios.get(`/api/v1/user/company-list`);
      if (res.data.success) {
        setOfficeList(res.data?.data);
      } else {
        setOfficeList(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAuthentication = async () => {
    try {
      const phoneNumber = formData.tel.replace(/-/g, "");
      // console.log("phoneNumber", phoneNumber);
      const res = await _axios.get(
        `/api/v1/user/confirm-send-phone?phoneNumber=${phoneNumber}`,
      );
      if (res.data.success) {
        setAuthCheckNumber(1);
        setAuthCheck(true);
        startCountdown(); // 카운트다운 시작
      } else {
        setAuthCheckNumber(0);
        setAuthCheck(false);
      }
      alert(res.data?.message);
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message);
      setAuthCheck(false);
    }
  };

  const handleAuthApply = async () => {
    try {
      const phoneNumber = formData.tel.replace(/-/g, "");
      const res = await _axios.post(`/api/v1/user/check-code`, {
        phoneNumber: phoneNumber,
        code: authNumber,
      });

      if (res.data.success) {
        alert("인증이 완료되었습니다.");
        setAuthCheckNumber(2);
        setAuthCheck(true);
        setIsAuthApplied(true); // 인증 성공 시 버튼 비활성화
        stopCountdown(); // 인증 성공 시 카운트다운 중지
      } else {
        // alert(res.data?.message);
        setAuthCheckNumber(3);
        setIsAuthApplied(false); // 실패면 잠금 해제 상태 유지
      }
    } catch (err) {
      console.error(err);
      setAuthCheckNumber(3);
      setIsAuthApplied(false); // 오류 시에도 잠금 해제
      // alert(err?.response?.data?.message)
    }
  };

  const handleUsernameCheck = async () => {
    try {
      const res = await _axios.get(
        `/api/v1/user/duplicate-check?username=${formData.username}`,
      );

      console.log("duplicate-check", res.data);
      if (res.data.success) {
        alert("사용 가능한 아이디입니다.");
        setIsUsernameChecked(true); //
      } else {
        alert("이미 사용 중인 아이디입니다.");
        setIsUsernameChecked(false); // 실패면 그대로 활성화 상태 유지
      }
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message);
      setIsUsernameChecked(false); // 에러 시에도 활성화 유지
    }
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  useEffect(() => {
    if (!formData?.username) {
      setIsUsernameChecked(false);
    }
  }, [formData?.username]);

  useEffect(() => {
    if (!authNumber) {
      setIsAuthApplied(false); // 인증번호 입력창이 비워지면 버튼 재활성화
    }
  }, [authNumber]);

  const showModal = (val) => {
    if (val === "terms") {
      setTermsModalOpen(true);
    } else if (val === "privacy") {
      setPrivacyModalOpen(true);
    }
  };

  const handleOk = () => {
    setTermsModalOpen(false);
    setPrivacyModalOpen(false);
  };

  const handleCancel = () => {
    setTermsModalOpen(false);
    setPrivacyModalOpen(false);
  };

  // 전화번호 형식 변환 함수 (숫자 -> 대시 포함 형식)
  const formatPhoneNumber = (phoneNumber) => {
    if (!phoneNumber) return "";
    const cleaned = phoneNumber.replace(/\D/g, "");
    if (cleaned.length === 11) {
      return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
    } else if (cleaned.length === 10) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
    }
    return phoneNumber;
  };

  // 전화번호에서 숫자만 추출하는 함수
  const extractNumbers = (phoneNumber) => {
    return phoneNumber.replace(/\D/g, "");
  };

  // 전화번호 형식 validation 함수
  const isValidPhoneNumber = (phoneNumber) => {
    if (!phoneNumber) return false;
    const cleaned = phoneNumber.replace(/\D/g, "");
    // 최소 10자리, 0으로 시작하는지 확인
    return cleaned.length >= 10 && cleaned.startsWith("0");
  };

  // 이메일 형식 validation 함수
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // ID: 소문자+숫자, 5~20자
  const isValidUsername = (v) => /^[a-z0-9]{5,20}$/.test(v || "");

  // PW: 8~16자, 대/소/숫자/특수 각 1개 이상
  // PW: 8~16자, 대문자/소문자/숫자/특수 중 최소 2종류 조합
  const isStrongPassword = (v) => {
    const s = v || "";
    if (s.length < 8 || s.length > 16) return false;

    const hasUpper = /[A-Z]/.test(s);
    const hasLower = /[a-z]/.test(s);
    const hasDigit = /[0-9]/.test(s);
    const hasSpecial = /[^A-Za-z0-9]/.test(s);

    const count = [hasUpper, hasLower, hasDigit, hasSpecial].filter(
      Boolean,
    ).length;
    return count >= 2;
  };

  const resetForm = () => {
    setFormData({
      companyId: null,
      name: null,
      username: null,
      gender: "M",
      password: null,
      passwordConfirm: null,
      email: null,
      tel: null,
    });
    setAgreement("N");
    setAuthNumber(null);
    resetAuthState(); // 인증 상태와 타이머도 함께 초기화
  };

  const submitForm = async () => {
    if (!isFormValid) return;

    setIsSubmitting(true);
    try {
      // API 요청 시 대시가 포함된 형식으로 전송
      const phoneDigits = String(formData?.tel || "").replace(/-/g, "");

      const submitData = {
        companyId: Number(formData.companyId),
        name: formData.name?.trim(),
        gender: formData.gender || "M",
        username: formData.username?.trim(),
        password: formData.password,
        passwordConfirm: formData.passwordConfirm,
        phoneNumber: phoneDigits, //
        email: formData.email?.trim(),
        role: "MEMBER", //
        checkPhoneYn: authCheckNumber === 2 ? "Y" : "N",
      };

      const res = await _axios.post("/api/v1/user/insert", submitData);
      if (res.status === 200) {
        alert(res.data.message);
                router.push("/");   // 확인 누르면 메인화면으로 이동

        // 모든 입력값 초기화
        setFormData({
          companyId: null,
          name: null,
          username: null,
          gender: "M",
          password: null,
          passwordConfirm: null,
          email: null,
          tel: null,
        });

        setAgreement("N");
        setAuthNumber(null);
        resetAuthState(); // 인증 상태와 타이머도 함께 초기화

        // onClose();
      }
    } catch (error) {
      // 1) 상태코드를 안전하게 숫자로 파싱
      const rawStatus = error?.response?.status;
      const status =
        typeof rawStatus === "string" ? Number(rawStatus) : rawStatus;

      // 2) 서버에서 내려주는 에러 메시지들 통합
      const msg =
        error?.response?.data?.message || error?.response?.data?.error || "";
      const msgText = String(msg);

      // 3) "409 CONFLICT" 또는 "중복" 키워드까지 감안해 분기
      if (status === 400) {
        if (msgText === "예약할 수 없습니다.")
          alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        else if (msgText === "이미 등록된 예약이 있습니다.")
          alert("해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
        else
          alert(msgText || "요청이 올바르지 않습니다. 입력값을 확인해주세요.");
      } else if (
        status === 409 ||
        /409\s*CONFLICT/i.test(msgText) ||
        /중복\s*된?\s*이메일/.test(msgText)
      ) {
        alert("이미 등록된 이메일이 있습니다. 다른 이메일을 사용해주세요.");
      } else if (status === 401 || status === 403) {
        alert(msgText || "인증이 만료되었습니다. 다시 로그인해주세요.");
        logout();
      } else if (status === 500) {
        alert("필수 항목을 모두 입력 후 회원가입을 눌러주세요.");
      } else {
        // 예외 케이스: 상태코드가 없거나, 위 조건에 걸리지 않을 때
        alert(
          msgText ||
            "요청 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // 이메일 형식 validation을 포함한 폼 유효성 검사
  const isFormValid =
    formData?.name?.length > 1 &&
    //  아이디: 소문자+숫자, 5~20자
    isValidUsername(formData?.username) &&
    isUsernameChecked &&
    // 전화/이메일 기존 조건 유지
    formData?.tel?.length > 10 &&
    isValidPhoneNumber(formData?.tel) &&
    formData?.email &&
    isValidEmail(formData?.email) &&
    formData?.companyId &&
    agreement === "Y" &&
    // 휴대폰 인증 성공(확인 버튼 성공)
    authCheckNumber === 2 &&
    // 비밀번호: 강도 + 일치
    isStrongPassword(formData?.password) &&
    formData?.password === formData?.passwordConfirm;

  return (
    <div className="relative guestmodal px-auto">
      <h4 className="text-f18 lg:text-f24 font-bold mb-4 lg:mb-5">
        {dict("join.agreement.title")}
      </h4>

      <div className="lg:mt-4 mt-2">
        <div className="text-f14 font-normal border border-[#D2CDC7] p-3 h-[110px] overflow-auto">
          <strong>개인정보 처리방침</strong>
          <br />
          <br />
          이지스자산운용 주식회사(이하 ‘회사’라고 합니다)는 이용자의 개인정보를
          안전하게 관리하고 있으며, 이용자가 언제든지 쉽게 확인할 수 있도록
          「개인정보 보호법」 제30조에 따라 개인정보 처리방침을 공개하고
          있습니다.
          <br />
          <br />
          1. 개인정보의 수집 ∙ 이용
          <br />
          ① 회사가 견적조회, 투어, 상담 문의 시 수집
          <br />
          ∙ 이용하는 개인정보는 다음과 같습니다.
          <br />
          - 수집 목적 : 회원 식별, 서비스 제공 및 응대
          <br />
          - 수집 항목 : 성명, 휴대폰번호, 이메일주소
          <br />
          - 보유 및 이용기간 : 해당 서비스 완료일 로부터 90일
          <br />
          <br />② 다만, 회사는 위에서 정한 보유 ∙ 이용 기간에도 불구하고 관련
          법령에 따라 개인정보를 일정기간 보유합니다.
        </div>
        <div className="flex flex-wrap mt-4 lg:mt-3 gap-3 justify-between ">
          <div className="flex-auto max-w-full w-full lg:max-w-[calc(50%-6px)]">
            <Checkbox
              className="w-full custom-checkbox "
              checked={agreement === "Y"}
              onChange={(e) => {
                setAgreement(e.target.checked ? "Y" : "N");
              }}
            >
              <span>{dict("join.agreement.listTitle")}</span>
            </Checkbox>
          </div>
        </div>
      </div>

      <h4 className="text-f18 lg:text-f24 font-bold mt-9 mb-4 lg:mt-10 lg:mb-5">
        {dict("join.userInfo.title")}
      </h4>
      <ul className="flex flex-col gap-3 lg:gap-5 items-start">
        <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.tenant")}
            </dt>
            <dd>
              <div className="w-full flex gap-[10px] items-center">
                <Select
                  value={formData?.companyId}
                  onChange={(value) =>
                    setFormData({ ...formData, companyId: value })
                  }
                  className="w-full "
                  placeholder={dict("join.userInfo.tenantPlaceholder")}
                  open={officeList?.length > 0 ? undefined : false}
                  disabled={!officeList || officeList.length === 0}
                  suffixIcon={
                    <div>
                      <Image
                        src={selectArrow}
                        width={20}
                        height={20}
                        className="lg:block hidden"
                        alt={"icon"}
                      />
                      <Image
                        src={selectArrowMo}
                        width={18}
                        height={18}
                        className="block lg:hidden"
                        alt={"icon"}
                      />
                    </div>
                  }
                >
                  {officeList?.map((company) => (
                    <Option
                      key={company.companyId}
                      value={company.companyId}
                      className="inputoption"
                    >
                      {company.companyName}
                    </Option>
                  ))}
                </Select>
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.name")}
            </dt>
            <dd className="font-0">
              <div className="w-full flex gap-[10px] items-center">
                <Input
                  placeholder={dict("join.userInfo.namePlaceholder")}
                  value={formData?.name || ""}
                  onChange={handleChangeName}
                  onCompositionStart={() => setIsComposing(true)}
                  onCompositionEnd={(e) => {
                    setIsComposing(false);
                    // 조합 끝난 값도 정제
                    setFormData({
                      ...formData,
                      name: e.target.value.replace(/[^가-힣a-zA-Z\s]/g, ""),
                    });
                  }}
                  maxLength={20}
                  className="p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px]"
                />
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.gender")}
            </dt>
            <dd className="font-0">
              <div className="w-full flex gap-[10px] items-center lg:h-[41px] h-[34px]">
                <Radio.Group
                  value={formData?.gender === "M" ? "M" : "F"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      gender: e.target.value,
                    })
                  }
                  options={[
                    { value: "M", label: dict("join.userInfo.genderMale") },
                    { value: "F", label: dict("join.userInfo.genderFemale") },
                  ]}
                  className="flex flex-row gap-[8px] lg:items-center"
                />
              </div>
            </dd>
          </dl>
        </li>
        <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.userid")}
            </dt>
            <dd>
              <div className="w-full flex gap-[10px] items-start">
                {/* Input + 안내문구를 세로로 쌓기 */}
                <div className="flex-1 flex flex-col">
                  <Input
                    placeholder={dict("join.userInfo.useridPlaceholder")}
                    value={formData?.username || ""}
                    onChange={handleChangeUsername}
                    onCompositionStart={() => setIsComposing(true)}
                    onCompositionEnd={(e) => {
                      setIsComposing(false);
                      const raw = e.target.value.replace(/[^a-z0-9]/g, "");
                      setFormData({ ...formData, username: raw });

                      // 조합 종료 시 에러 재평가
                      if (!raw) setUsernameError("");
                      else if (!/^[a-z0-9]+$/.test(raw))
                        setUsernameError(
                          "아이디는 영문 소문자와 숫자만 가능합니다.",
                        );
                      else if (!/^[a-z0-9]{5,20}$/.test(raw))
                        setUsernameError("아이디는 5~20자여야 합니다.");
                      else setUsernameError("");
                    }}
                    maxLength={30}
                    className={`p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px] ${
                      usernameError ? "border-red-500" : ""
                    }`}
                  />
                  {usernameError && (
                    <p className="mt-1 text-xs text-red-500">{usernameError}</p>
                  )}
                </div>

                <button
                  className="workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeWhite text-themeBlack whitespace-nowrap"
                  // 형식 통과 + (아직 중복확인 안 함) 일 때만 활성
                  disabled={
                    !isValidUsername(formData?.username) || isUsernameChecked
                  }
                  onClick={handleUsernameCheck}
                >
                  {dict("join.userInfo.useridCheck")}
                </button>
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.password")}
            </dt>
            <dd className="font-0">
              <div className="w-full flex flex-col gap-1 items-start">
                <Input.Password
                  rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px]"
                  placeholder={dict("join.userInfo.passwordPlaceholder")}
                  className={`flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border box-border text-themeBlack ${
                    formData?.password && !isStrongPassword(formData?.password)
                      ? "border-red-500"
                      : "border-themeWhite"
                  }`}
                  iconRender={(visible) => (
                    <Image src={visible ? eyeOff : eyeOn} alt="ico" />
                  )}
                  value={formData?.password || ""}
                  onChange={handleChangePassword}
                  maxLength={16}
                />
                {formData?.password &&
                  !isStrongPassword(formData?.password) && (
                    <p className="text-themeRed text-xs mt-1">
                      비밀번호는 8~16자이며, 대/소문자/숫자/특수문자 중 최소
                      2가지 이상을 포함해야 합니다.
                    </p>
                  )}
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.passwordConfirm")}
            </dt>
            <dd className="font-0">
              <div className="w-full flex flex-col gap-1 items-start lg:min-h-[41px] min-h-[34px]">
                <Input.Password
                  rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
                  placeholder={dict("join.userInfo.passwordConfirmPlaceholder")}
                  className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
                  iconRender={(visible) => (
                    <Image src={visible ? eyeOff : eyeOn} alt="ico" />
                  )}
                  value={formData?.passwordConfirm || ""}
                  onChange={handleChangePasswordConfirm}
                  maxLength={16}
                />
                {formData?.password?.length >= 8 &&
                formData?.passwordConfirm !== formData?.password ? (
                  <p className="text-themeRed text-xs mt-1">
                    {dict("join.userInfo.passwordError")}
                  </p>
                ) : (
                  <></>
                )}
              </div>
            </dd>
          </dl>
        </li>
        <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.phone")}
            </dt>
            <dd>
              <div className="w-full flex gap-[10px] items-center">
                <Input
                  placeholder={dict("join.userInfo.phonePlaceholder")}
                  value={formData?.tel || "010-"}
                  maxLength={13}
                  onChange={(e) => {
                    const value = e.target.value;

                    // 010-으로 시작하지 않으면 010- 추가
                    if (!value.startsWith("010-")) {
                      setFormData({
                        ...formData,
                        tel: "010-",
                      });
                      return;
                    }

                    // 010- 이후 부분만 숫자 허용
                    const afterPrefix = value.substring(4);
                    const onlyNumbers = afterPrefix.replace(/\D/g, "");

                    // 8자리까지만 입력 가능
                    const limitedNumbers = onlyNumbers.slice(0, 8);

                    // 포맷팅된 번호 생성
                    let formattedNumber = "010-";
                    if (limitedNumbers.length === 0) {
                      // 숫자가 없으면 010-만 유지
                      formattedNumber = "010-";
                    } else if (limitedNumbers.length >= 4) {
                      formattedNumber += `${limitedNumbers.substring(0, 4)}-${limitedNumbers.substring(4)}`;
                    } else {
                      formattedNumber += limitedNumbers;
                    }

                    setFormData({
                      ...formData,
                      tel: formattedNumber,
                    });
                  }}
                  onKeyDown={(e) => {
                    // 백스페이스 키 처리
                    if (e.key === "Backspace") {
                      const currentValue = e.target.value;
                      const cursorPosition = e.target.selectionStart;

                      // 커서가 대시 바로 앞에 있을 때 대시를 건너뛰도록 처리
                      if (
                        cursorPosition === 9 &&
                        currentValue.charAt(8) === "-"
                      ) {
                        e.preventDefault();
                        const newValue =
                          currentValue.substring(0, 8) +
                          currentValue.substring(9);
                        setFormData({
                          ...formData,
                          tel: newValue,
                        });
                        // 커서 위치 조정
                        setTimeout(() => {
                          e.target.setSelectionRange(8, 8);
                        }, 0);
                      }
                    }
                  }}
                  className={`p-2.5 rounded border w-full ${
                    formData?.tel && !isValidPhoneNumber(formData?.tel)
                      ? "border-red-500"
                      : ""
                  }`}
                />
                <button
                  className="workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeWhite text-themeBlack whitespace-nowrap"
                  onClick={handleAuthentication}
                  disabled={
                    formData?.tel?.length < 13 ||
                    !isValidPhoneNumber(formData?.tel)
                  }
                >
                  {authCheck
                    ? dict("join.userInfo.authentication2")
                    : dict("join.userInfo.authentication")}
                </button>
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.authNumber")}
            </dt>
            <dd>
              <div className="w-full flex gap-[10px] items-start">
                <div className="relative w-full">
                  <Input
                    placeholder={dict("join.userInfo.authPlaceholder")}
                    value={authNumber}
                    onChange={(e) => setAuthNumber(e.target.value)}
                    disabled={!authCheck}
                    maxLength={6}
                    className="p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px]"
                  />
                  {showTimer && (
                    <>
                      <span className="absolute right-2 top-2 lg:top-2.5 text-themeRed text-f12 lg:text-f14">
                        {formatTime(timeLeft)}
                      </span>
                    </>
                  )}

                  {authCheckNumber ? (
                    <>
                      {authCheckNumber === 1 && (
                        <p className="text-themeBlack text-xs mt-1">
                          {dict("join.userInfo.authPlaceholder1")}
                        </p>
                      )}
                      {authCheckNumber === 2 && (
                        <p className="text-themeRed text-xs mt-1">
                          {dict("join.userInfo.authPlaceholder2")}
                        </p>
                      )}
                      {authCheckNumber === 3 && (
                        <p className="text-themeRed text-xs mt-1">
                          {dict("join.userInfo.authPlaceholder3")}
                        </p>
                      )}
                    </>
                  ) : (
                    <></>
                  )}
                </div>
                <button
                  className="workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeWhite text-themeBlack whitespace-nowrap"
                  disabled={
                    authNumber?.length !== 6 || !authCheck || isAuthApplied
                  }
                  onClick={handleAuthApply}
                >
                  {dict("join.userInfo.authApply")}
                </button>
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.email")}
            </dt>
            <dd className="font-0">
              <div className="w-full flex flex-col gap-[3px] items-start lg:h-[41px] h-[34px]">
                <Input
                  placeholder={dict("join.userInfo.emailPlaceholder")}
                  value={formData?.email || ""}
                  maxLength={50}
                  onChange={handleChangeEmail}
                  onCompositionStart={() => setIsComposing(true)}
                  onCompositionEnd={handleCompositionEnd}
                  className={`p-2.5 rounded border w-full ${
                    formData?.email && !isValidEmail(formData?.email)
                      ? "border-red-500"
                      : ""
                  }`}
                />
                {formData?.email && !isValidEmail(formData?.email) && (
                  <p className="text-themeRed text-xs mt-1">
                    {dict("work.guestservices.visitor.emailError")}
                  </p>
                )}
              </div>
            </dd>
          </dl>
        </li>
      </ul>

      <p className="whitespace-pre-wrap mt-[80px] text-center text-themeBlack text-f16 font-semibold">
        {dict("join.userInfo.joinText")}
      </p>

      <div className="mt-8 lg:mt-[60px] flex justify-center gap-2">
        <button
          className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold
            ${isFormValid && !isSubmitting ? "bg-themeBlack text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
          onClick={submitForm}
          disabled={!isFormValid || isSubmitting}
        >
          {dict("join.userInfo.joinButton")}
        </button>

        <button
          className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeBlack text-white`}
          onClick={resetForm}
        >
          {dict("join.userInfo.cancelButton")}
        </button>
      </div>
      <Loading visible={isSubmitting} />

      <ModalPrivacy
        open={privacyModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      />
      <ModalTerms
        open={termsModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      />
    </div>
  );
}
