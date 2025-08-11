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

export default function JoinForm({ dict, checkPass }) {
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
  const userInfo = useAuthStore((state) => state.userInfo);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPhoneChange, setPhoneChange] = useState(false);
  
  // 카운트다운 관련 상태
  const [showTimer, setShowTimer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5분 = 300초
  const [timerId, setTimerId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyId: null,
    name: null,
    username: null,
    gender: "M",
    password: null,
    passwordConfirm: null,
    email: null,
    phoneNumber: null,
  });

  const [passData, setPassData] = useState({
    password: null,
    newPassword: null,
    confirmPassword: null
  });

  const [isComposing, setIsComposing] = useState(false);
  const [isPassChange, setIsPassChange] = useState(false);
  const [password, setPassword] = useState("");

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
        name: value.replace(/[^가-힣a-zA-Z0-9\s]/g, ""),
      });
    }
  };

  const handleChangeUsername = (e) => {
    const value = e.target.value;
    if (isComposing) {
      // 조합 중에는 그대로 입력
      setFormData({ ...formData, username: value });
    } else {
      // 영문 소문자 + 숫자만 허용 (띄어쓰기, 특수문자, 대문자 불가)
      setFormData({
        ...formData,
        username: value.replace(/[^a-z0-9]/g, ""),
      });
    }
  };

  const handleChangePassword = (e) => {
    const value = e.target.value;
    // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
    const filteredValue = value.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, "");
    if (filteredValue.length <= 16) {
      setFormData({ ...formData, password: filteredValue });
    }
  };

  const handleChangePasswordConfirm = (e) => {
    const value = e.target.value;
    // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
    const filteredValue = value.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, "");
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
    } else {
      router.push('/');
    }
  }, [hasHydrated, accessToken]);


  useEffect(() => {
    mutateOfficeList();
  }, []);


  useEffect(() => {
    console.log(
      (formData?.name?.length > 1 &&
      formData?.username?.length > 1 &&
      formData?.phoneNumber?.length > 10 &&
      isValidPhoneNumber(formData?.phoneNumber) &&
      formData?.email?.length > 1 &&
      isValidEmail(formData?.email)) && !isSubmitting,
      '----',
      formData?.companyId,
      formData, userInfo);
  }, [formData]);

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
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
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
      const res = await _axios.get(
        `/api/v1/user/company-list`,
      );
      if (res.data.success) {
        setOfficeList(res.data?.data);
      } else {
        setOfficeList(null);
      }
    } catch (err) {
      console.error(err);
    }

    try {
      const res2 = await _axios.get(
        `/api/v1/user/profile/detail?lang=${currentLocale}`,
      );
      if (res2.data.success) {
        console.log(res2.data?.data);
        setFormData({
          ...res2.data?.data,
          password: null
        });
      } else {
        setFormData(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAuthentication = async () => {
    try {
      const phoneNumber = formData.phoneNumber.replace(/-/g, '');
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
      alert(err?.response?.data?.message)
      setAuthCheck(false);
    }
  }

  const handleAuthApply = async () => {
    try {
      const phoneNumber = formData.phoneNumber.replace(/-/g, '');
      const res = await _axios.post(
        `/api/v1/user/check-code`,
        {
          phoneNumber: phoneNumber,
          code: authNumber
        }
      );
      if (res.data.success) {
        // alert(res.data?.message);
        setAuthCheckNumber(2);
        setAuthCheck(true);
        stopCountdown(); // 인증 성공 시 카운트다운 중지
      } else {
        // alert(res.data?.message);
        setAuthCheckNumber(3);
      }
    } catch (err) {
      console.error(err);
      setAuthCheckNumber(3);
      // alert(err?.response?.data?.message)
    }
  }

  const handleUsernameCheck = async () => {
    try {
      const res = await _axios.get(
        `/api/v1/user/duplicate-check?username=${formData.username}`,
      );

      console.log("duplicate-check", res.data);
      if (res.data.success) {
        alert("사용 가능한 아이디입니다.");
      } else {
        alert("이미 사용 중인 아이디입니다.");
      }
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message)
    }
  }

  // useEffect(() => {
  //   console.log(formData)
  // }, [formData]);

  useEffect(() => {
    console.log('UserForm passData checkPass:', passData, checkPass);
    console.log(
      passData?.password?.length > 3,
      passData?.newPassword?.length > 7,
      passData?.confirmPassword?.length > 7,
      passData?.password === checkPass,
      passData?.password !== passData?.newPassword,
      passData?.newPassword === passData?.confirmPassword
    )
  }, [passData, checkPass]);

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

  // 비밀번호 복잡도 검증 함수
  const isPasswordComplex = (password) => {
    if (!password || password.length < 4) return false;
    
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    // 영문 대소문자, 숫자, 특수문자 중 2가지 이상 조합
    const categories = [hasUpperCase || hasLowerCase, hasNumbers, hasSpecialChar];
    const validCategories = categories.filter(Boolean);
    
    return validCategories.length >= 2;
  };

  const resetForm = () => {
    setFormData({
      gender: "M",
      password: null,
      passwordConfirm: null,
      email: null,
      phoneNumber: null,
    });
    setAuthNumber(null);
    resetAuthState(); // 인증 상태와 타이머도 함께 초기화
  };

  const submitForm = async () => {
    // console.log(isFormValid)
    if (
      !(formData?.name?.length > 1 &&
      formData?.username?.length > 1 &&
      formData?.phoneNumber?.length > 10 &&
      isValidPhoneNumber(formData?.phoneNumber) &&
      formData?.email?.length > 1 &&
      isValidEmail(formData?.email) && !isSubmitting) 
      ) return;

    setIsSubmitting(true);
    try {
      // API 요청 시 대시가 포함된 형식으로 전송
      const submitData = {
        ...formData,
        phoneNumber: formatPhoneNumber(formData.phoneNumber)
      };

      if(isPhoneChange) {
        submitData.checkPhoneYn = "Y";
      }

      const res = await _axios.post("/api/v1/user/profile/update", submitData);
      if (res.status === 200) {
        alert(res.data.message);

        // 모든 입력값 초기화
        setFormData({
          companyId: null,
          name: null,
          username: null,
          gender: "M",
          password: null,
          passwordConfirm: null,
          email: null,
          phoneNumber: null,
        });

        setAuthNumber(null);
        resetAuthState(); // 인증 상태와 타이머도 함께 초기화

        // onClose();
      }
    } catch (error) {
      const msg = error?.response?.data?.message;
      if (error?.response?.status === 400) {
        if (msg === "수정할 수 없습니다.")
          alert("변경할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        else if (msg === "이미 등록된 변경이 있습니다.")
          alert("해당 날짜와 시간에는 이미 등록된 변경이 있습니다.");
      } else if ([401, 403].includes(error?.response?.status)) {
        alert(msg);
        logout();
      } else if (error?.response?.status === 500) {
        alert("필수 항목을 모두 입력 후 회원가입을 눌러주세요.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };


  const changePass = async () => {
    if (!isPassValid) return;

    setIsSubmitting(true);
    try {
      // API 요청 시 대시가 포함된 형식으로 전송
      const submitData = {
        ...passData
      };

      const res = await _axios.post("/api/v1/user/change-password", submitData);
      if (res.status === 200) {
        alert(dict("join.userInfo.changePasswordMessage"));
        setIsModalOpen(false);
        // 모든 입력값 초기화
        setPassData({
          password: null,
          newPassword: null,
          confirmPassword: null
        });
        // onClose();
      }
    } catch (error) {
      const msg = error?.response?.data?.message;
      if (error?.response?.status === 400) {
        alert(msg);
      } else if ([401, 403].includes(error?.response?.status)) {
        alert(msg);
        logout();
      } else if (error?.response?.status === 500) {
        alert(msg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };


  // 이메일 형식 validation을 포함한 폼 유효성 검사
  const isFormValid =
    formData?.name?.length > 1 &&
    formData?.username?.length > 1 &&
    formData?.phoneNumber?.length > 10 &&
    isValidPhoneNumber(formData?.phoneNumber) &&
    formData?.email?.length > 1 &&
    isValidEmail(formData?.email) &&
    formData?.companyId;

  const isPassValid =
    passData?.password?.length > 3 &&
    passData?.newPassword?.length > 7 &&
    passData?.confirmPassword?.length > 7 &&
    passData?.password === checkPass &&
    passData?.password !== passData?.newPassword &&
    passData?.newPassword === passData?.confirmPassword &&
    isPasswordComplex(passData?.newPassword);

  return (
    <div className="relative guestmodal px-auto">
      <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
        {dict("join.userInfo.editTitle")}
      </h3>
      <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
        {dict("join.userInfo.editSubTitle")}
      </p>

      <ul className="pt-10 lg:pt-[60px] flex flex-col gap-3 lg:gap-5 items-start">

        <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.tenant")}
            </dt>
            <dd>
              <div className="w-full flex flex-col gap-2 items-start">
                <Select
                  value={userInfo?.companyId || formData?.companyId}
                  onChange={(value) =>
                    setFormData({ ...formData, companyId: value })
                  }
                  className="w-full "
                  placeholder={dict("join.userInfo.tenantPlaceholder")}
                  open={officeList?.length > 0 ? undefined : false}
                  disabled={true}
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
                <p className="text-themeBlack text-xs mt-1">
                  {dict("join.userInfo.tenantPlaceholder1")}
                </p>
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
                      name: e.target.value.replace(/[^가-힣a-zA-Z0-9\s]/g, ""),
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
              <div className="w-full flex gap-[10px] items-center">
                <Input
                  placeholder={dict("join.userInfo.useridPlaceholder")}
                  value={formData?.username || ""}
                  disabled={true}
                  maxLength={30}
                  className="p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px]"
                />
              </div>

              <p className="text-themeBlack text-xs mt-1">
                  {dict("join.userInfo.namePlaceholder1")}
                </p>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("join.userInfo.password")}
            </dt>
            <dd className="font-0">
              <div className="w-full flex gap-[10px] items-center">
                <Input.Password
                  rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
                  placeholder={dict("join.userInfo.passwordPlaceholder")}
                  className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
                  iconRender={(visible) => (
                    <Image 
                      src={visible ? eyeOff : eyeOn} 
                      alt="ico" 
                      style={{ pointerEvents: 'none' }}
                    />
                  )}
                  value={checkPass || formData?.password || ""}
                  onChange={handleChangePassword}
                  onClick={() => setIsPassChange(true)}
                  readOnly={true}
                  maxLength={16}
                />

                <button className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeWhite text-themeBlack whitespace-nowrap ${isPassChange ? "" : "hidden"}`}
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                >
                  {dict("join.userInfo.passwordChange")}
                </button>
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
                  value={formData?.phoneNumber || "010-"}
                  maxLength={13}
                  onChange={(e) => {
                    const value = e.target.value;
                    
                    // 010-으로 시작하지 않으면 010- 추가
                    if (!value.startsWith("010-")) {
                      setFormData({
                        ...formData,
                        phoneNumber: "010-",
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
                      phoneNumber: formattedNumber,
                    });
                  }}
                  onKeyDown={(e) => {
                    setPhoneChange(true);
                    // 백스페이스 키 처리
                    if (e.key === 'Backspace') {
                      const currentValue = e.target.value;
                      const cursorPosition = e.target.selectionStart;
                      
                      // 커서가 대시 바로 앞에 있을 때 대시를 건너뛰도록 처리
                      if (cursorPosition === 9 && currentValue.charAt(8) === '-') {
                        e.preventDefault();
                        const newValue = currentValue.substring(0, 8) + currentValue.substring(9);
                        setFormData({
                          ...formData,
                          phoneNumber: newValue,
                        });
                        // 커서 위치 조정
                        setTimeout(() => {
                          e.target.setSelectionRange(8, 8);
                        }, 0);
                      }
                    }
                  }}
                  className={`p-2.5 rounded border w-full ${
                    formData?.phoneNumber && !isValidPhoneNumber(formData?.phoneNumber)
                      ? "border-red-500"
                      : ""
                  }`}
                />
                <button className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeWhite text-themeBlack whitespace-nowrap
                  ${isPhoneChange ? "" : "hidden"}
                  ${formData?.phoneNumber?.length < 13 || !isValidPhoneNumber(formData?.phoneNumber) ? "cursor-not-allowed" : ""}`}
                  onClick={handleAuthentication} 
                  disabled={formData?.phoneNumber?.length < 13 || !isValidPhoneNumber(formData?.phoneNumber)}
                >
                  {authCheck ? dict("join.userInfo.authentication2") : dict("join.userInfo.authentication")}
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
                  ) : (<></>)}
                  
                </div>
                <button className="workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeWhite text-themeBlack whitespace-nowrap"
                  disabled={authNumber?.length !== 6 || !authCheck}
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


      <div className="mt-8 lg:mt-[60px] flex justify-center gap-2">
        <button
          className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold
            ${(
              (formData?.name?.length > 1 &&
              formData?.username?.length > 1 &&
              formData?.phoneNumber?.length > 10 &&
              isValidPhoneNumber(formData?.phoneNumber) &&
              formData?.email?.length > 1 &&
              isValidEmail(formData?.email)) 
              && !isSubmitting) ? "bg-themeBlack text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
          onClick={submitForm}
          disabled={isSubmitting}
        >
          {dict("join.userInfo.editButton")}
        </button>
      </div>
      <Loading visible={isSubmitting} />

      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        centered
        title={
          <h2 className="mb-[24px] lg:mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[16px]">
            {dict("join.userInfo.changePassword")}
          </h2>
        }
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            className="lg:w-10 lg:h-10"
            onClick={() => {
              setIsModalOpen(false);
            }}
          />
        }
        width={{
          xs: "90%",
          sm: "80%",
          md: "70%",
          lg: "800px",
          xl: "50%",
          xxl: "40%",
        }}
      >
        <div className="guestmodal px-[-4px] lg:px-[16px] pb-[20px]">
          <ul className="flex flex-col gap-3 lg:gap-5 items-start">
            <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
              <dl className="flex flex-col gap-2 w-full lg:max-w-[calc(50%-6px)]">
                <dt className="text-f14 lg:text-f16 font-medium">
                  {dict("join.userInfo.currentPassword")}
                </dt>
                <dd>
                  <div className="w-full flex flex-col gap-2 items-start">
                    <Input.Password
                      rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
                      placeholder={dict("join.userInfo.passwordPlaceholder")}
                      className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
                      iconRender={(visible) => (
                        <Image src={visible ? eyeOff : eyeOn} alt="ico" />
                      )}
                      value={passData?.password || ""}
                      onChange={(e) => {
                        const value = e.target.value;
                        // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
                        const filteredValue = value.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, "");
                        if (filteredValue.length <= 16) {
                          setPassData({ ...passData, password: filteredValue });
                        }
                      }}
                      maxLength={16}
                    />

                    {(passData?.password !== null && passData?.password !== "" && passData?.password !== checkPass) && (
                      <p className="text-themeRed text-xs">
                        {dict("join.userInfo.currentPasswordCheck")}
                      </p>
                    )}
                  </div>
                </dd>
              </dl>
            </li>
            <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
              <dl className="flex flex-col gap-2 w-full">
                <dt className="text-f14 lg:text-f16 font-medium">
                  {dict("join.userInfo.newPassword")}
                </dt>
                <dd>
                  <div className="w-full flex flex-col gap-2 items-start">
                    <Input.Password
                      rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
                      placeholder={dict("join.userInfo.passwordPlaceholder")}
                      className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
                      iconRender={(visible) => (
                        <Image src={visible ? eyeOff : eyeOn} alt="ico" />
                      )}
                      value={passData?.newPassword || ""}
                      onChange={(e) => {
                        const value = e.target.value;
                        // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
                        const filteredValue = value.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, "");
                        if (filteredValue.length <= 16) {
                          setPassData({ ...passData, newPassword: filteredValue });
                        }
                      }}
                      maxLength={16}
                    />
                    {( passData?.newPassword !== null && passData?.newPassword?.length < 8) && (
                      <p className="text-themeRed text-xs">
                        {dict("join.userInfo.passwordCheck")}
                      </p>
                    )}
                    {(passData?.newPassword?.length >= 8 && !isPasswordComplex(passData?.newPassword)) && (
                      <p className="text-themeRed text-xs">
                        {dict("join.userInfo.passwordCheck")}
                      </p>
                    )}
                    {(passData?.newPassword?.length >= 8 && passData?.newPassword === checkPass) && (
                      <p className="text-themeRed text-xs">
                        {dict("join.userInfo.passwordDiff")}
                      </p>
                    )}
                  </div>
                </dd>
              </dl>

              <dl className="flex flex-col gap-2 w-full">
                <dt className="text-f14 lg:text-f16 font-medium">
                  {dict("join.userInfo.newPassword2")}
                </dt>
                <dd>
                  <div className="w-full flex flex-col gap-2 items-start">
                    <Input.Password
                      rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
                      placeholder={dict("join.userInfo.passwordPlaceholder")}
                      className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
                      iconRender={(visible) => (
                        <Image src={visible ? eyeOff : eyeOn} alt="ico" />
                      )}
                      value={passData?.confirmPassword || ""}
                      onChange={(e) => {
                        const value = e.target.value;
                        // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
                        const filteredValue = value.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, "");
                        if (filteredValue.length <= 16) {
                          setPassData({ ...passData, confirmPassword: filteredValue });
                        }
                      }}
                      maxLength={16}
                    />
                    {(passData?.confirmPassword !== null && passData?.confirmPassword !== "" && passData?.confirmPassword !== passData?.newPassword) && (
                      <p className="text-themeRed text-xs">
                        {dict("join.userInfo.confirmPasswordCheck")}
                      </p>
                    )}
                  </div>
                </dd>
              </dl>
            </li>
          </ul>

          <div className="mt-8 lg:mt-[60px] flex justify-center gap-2">
            <button
              className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold
                ${isPassValid && !isSubmitting ? "bg-themeBlack text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
              onClick={changePass}
              disabled={!isPassValid}
            >
              {dict("join.userInfo.editButton")}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
