"use client";
import _axios from "@/app/lib/axios";
import { useAuthStore } from "@/app/store/auth";
import { setUserIdentity, isNativeApp } from "@/app/lib/bridge";
import { sendLoginIdentityToApp } from "@/app/lib/identityBridge";
import icoClose from "@images/icon/ic_close.svg";
import eyeOff from "@images/icon/ico-visibility_off.svg";
import eyeOn from "@images/icon/ico-visibility_on.svg";
import logo from "@images/logo-login.svg";
import { Checkbox, Input, Modal } from "antd";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { getCookie } from "cookies-next";
import { invalidateOnAuthChange } from "@/app/lib/swrUtils";
import Link from "next/link";
import FindPwModal from "@/app/components/auth/FindPwModal";

export function LoginModal({ open, onClose, onSuccess }) {
  const dict = useTranslations();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setUserInfo = useAuthStore((state) => state.setUserInfo);
  const [errorMessage, setErrorMessage] = useState("");
  const [disabled, setDisabled] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const [isFindPwOpen, setFindPwOpen] = useState(false);
  const [saveId, setSaveId] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setDisabled(!(username && password));
  }, [username, password]);

  useEffect(() => {
    const saved = localStorage.getItem("savedUsername");
    if (saved) {
      setUsername(saved);
      setSaveId(true);
    }
  }, []);

  const handleLogin = async () => {
    const data = new URLSearchParams();
    data.append("username", username);
    data.append("password", password);

    const usernameSnapshot = username;

    const locale = getCookie("NEXT_LOCALE");
    try {
      const res = await _axios.post("/api/v1/auth/login", data, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Locale": locale,
        },
      });

      if (res.status === 200) {
        // 필요한 필드만 저장 (accessToken 제외)
        const { accessToken, warningLogin, isInit, ...restUserInfo } = res.data;

        // 사용자 식별자 추출 (여러 가능한 필드명 확인)
        const userId =
          restUserInfo.userId ||
          restUserInfo.id ||
          restUserInfo.username ||
          restUserInfo.user_id ||
          restUserInfo.memberId ||
          username; // 입력한 username을 fallback으로 사용

        // 토큰 저장 (기존 auth store 사용 - 이미 브릿지 통신 포함)
        await setAccessToken(accessToken, userId);

        // 전용 Identity 브릿지 함수로 사용자 식별자 전달
        await sendLoginIdentityToApp(restUserInfo, username);

        setUserInfo(restUserInfo);

        if (saveId && usernameSnapshot) {
          localStorage.setItem("savedUsername", usernameSnapshot);
        } else {
          localStorage.removeItem("savedUsername");
        }

        setUsername("");
        setPassword("");
        setErrorMessage("");
        onClose();
        onSuccess?.({ warningLogin, isInit });
        onSuccess?.({
          warningLogin: res.data.warningLogin,
          isInit: res.data.isInit,
        });

        onSuccess?.({ warningLogin, isInit });

        // 로그인 성공 시 스크롤 플래그 초기화
        sessionStorage.removeItem("authPageScrolled");

        // SWR 캐시 무효화하여 자동으로 데이터 재요청
        invalidateOnAuthChange();
      }
    } catch (error) {
      if (error?.response?.status === 400) {
        setErrorMessage(error.response.data.message);
      } else {
        alert("Login failed");
      }
    }
  };

  if (!isMounted) return null;

  return createPortal(
    <div className="flex flex-col gap-[12px] max-w-[600px] mx-auto ">
      <Modal
        rootClassName="login-modal"
        title={
          <div className="flex flex-col gap-2 lg:gap-2.5 justify-center items-center lg:mt-10">
            <Image
              src={logo}
              alt="logo"
              width={166}
              height={20}
              className="h-4 lg:h-5"
            />
            <h1 className="text-f16 lg:text-f20 font-semibold text-themeBlack">
              {dict("common.login.title")}
            </h1>
          </div>
        }
        centered
        open={open}
        footer={null}
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            className="lg:w-10 lg:h-10"
            onClick={() => {
              onClose();
              // 현재 페이지가 /work가 아닌 경우에만 리다이렉트
              if (window.location.pathname !== "/work") {
                router.push("/work");
              }
            }}
          />
        }
        width={{
          xs: "90%",
          sm: "70%",
          md: "70%",
          lg: "800px",
          xl: "800px",
          xxl: "800px",
        }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="flex flex-col gap-2 lg:gap-3 max-w-[400px] w-full mx-auto"
        >
          <Input
            placeholder={dict("common.login.idPlaceholder")}
            value={username}
            onChange={
              (e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9]/g, "")) // 영문+숫자만 허용, 공백 및 특수문자 제거
            }
            className="flex-1 max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite text-themeBlack box-border"
          />
          <Input.Password
            rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
            placeholder={dict("common.login.pwPlaceholder")}
            className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
            iconRender={(visible) => (
              <Image src={visible ? eyeOff : eyeOn} alt="ico" />
            )}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex justify-between lg:pt-1 lg:pb-1 pt-2 pb-2">
            <div className="flex items-center gap-2 pt-2 pb-2 lg:pt-1 lg:pb-1">
              <Checkbox
                className="shrink-0" // 체크박스는 고정폭으로
                checked={saveId}
                onChange={(e) => {
                  const next = typeof e === "boolean" ? e : e?.target?.checked;
                  setSaveId(!!next);
                }}
              >
                <span className="text-f12 lg:text-f14 leading-none">
                  {dict("common.login.idSave")}
                </span>
              </Checkbox>
            </div>
            <div className="w-full mt-1 flex justify-end items-center gap-3">
              <Link
                href="/join"
                className="underline hover:text-themeBlack hover:underline p-1 lg:text-f14 text-f12"
              >
                {dict("join.userInfo.joinButton")}
              </Link>

              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setFindPwOpen(true); // 모달 열기
                }}
                className="underline hover:text-themeBlack hover:underline p-1 lg:text-f14 text-f12"
              >
                {dict("join.userInfo.findPassword")}
              </Link>
            </div>
          </div>
          <button
            disabled={disabled}
            // onClick={handleLogin}
            className="lg:max-w-[400px] w-full lg:h-10  h-[34px]  text-f12 lg:text-f14 bg-themeBlack text-themeWhite font-semibold rounded overflow-hidden  disabled:bg-themeWhite disabled:!text-themeGrey disabled:!text-opacity-50"
          >
            {dict("common.login.button")}
          </button>

          <p
            className={`${errorMessage === "" ? "hidden" : "block h-min"} lg:pt-1 mx-auto text-center text-f12 lg:text-f14 text-themeRed`}
          >
            {errorMessage}
          </p>
        </form>

        <div className="max-w-[400px] w-full mx-auto mt-6 lg:mt-10">
          <p className="text-f12 lg:text-f14 text-themeBlack font-medium">
            {dict("common.login.notice")}
          </p>
          <p className="mt-[12px] lg:mt-5 text-f12 font-bold theme-black">
            {dict("common.login.listTitle")}
          </p>
          <ul className="bullet-list mt-1">
            {/* <li>{dict("common.login.list.desc1")}</li> */}
            <li>{dict("common.login.list.desc2")}</li>
          </ul>
        </div>
      </Modal>
      {/* 로그인 모달 JSX 어딘가 아래쪽에 추가 */}
      {isFindPwOpen && (
        <FindPwModal
          open={isFindPwOpen}
          onClose={() => setFindPwOpen(false)} // ← **여기서만 닫게 함**
        />
      )}
    </div>,
    document.body,
  );
}
