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

export function FindPwModal({ open, onClose, onSuccess }) {
  const dict = useTranslations();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setUserInfo = useAuthStore((state) => state.setUserInfo);
  const [errorMessage, setErrorMessage] = useState("");
  const [disabled, setDisabled] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setDisabled(!(username && email));
  }, [username, email]);

  const handleLogin = async (e) => {
    e?.preventDefault?.();

    // 선택: 비활성화/중복 클릭 방지용 가드 (disabled/submitting 상태가 있다면 활용)
    if (typeof disabled !== "undefined" && disabled) return;

    const locale = getCookie("NEXT_LOCALE");
    try {
      const res = await _axios.post(
        "/api/v1/user/find-password",
        {
          username: (username || "").trim(),
          email: (email || "").trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
            ...(locale ? { "X-Locale": locale } : {}),
          },
        },
      );

      if (res?.status === 200 || res?.data?.success) {
        const msg =
          res?.data?.message || "임시 비밀번호가 이메일로 발송되었습니다.";
        if (typeof window !== "undefined") {
          window.alert(msg);
        }
        setErrorMessage?.("");
        setUsername?.("");
        setEmail?.("");
        onSuccess?.({
          sent: true,
          username: (username || "").trim(),
          email: (email || "").trim(),
        });
        onClose?.();
        return;
      }

      // 혹시 status 200이 아닌데도 여길 타면 에러 처리
      setErrorMessage?.(
        "요청 처리에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      );
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "요청에 실패했습니다. 잠시 후 다시 시도해 주세요.";
      setErrorMessage?.(msg);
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
              {dict("common.login.findPwTitle")}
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
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose?.();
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
          <div className="flex flex-col">
            <Input
              rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px]"
              placeholder={dict("common.login.emailPlaceholder")}
              className="flex-1 p-2 lg:p-2.5 text-f12 lg:te...f14 rounded border border-themeWhite box-border text-themeBlack"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* 안내 문구 추가 */}
            <p className="mt-2 mb-7 text-xs lg:text-s text-gray-500">
              입력하신 이메일로 저장된 아이디의 임시 비밀번호가 발송됩니다.
            </p>
          </div>

          <button
            disabled={disabled}
            // onClick={handleLogin}
            className="lg:max-w-[400px] w-full lg:h-10  h-[34px]  text-f12 lg:text-f14 bg-themeBlack text-themeWhite font-semibold rounded overflow-hidden  disabled:bg-themeWhite disabled:!text-themeGrey disabled:!text-opacity-50"
          >
            {dict("common.login.confirmButton")}
          </button>

          <p
            className={`${errorMessage === "" ? "hidden" : "block h-min"} lg:pt-1 mx-auto text-center text-f12 lg:text-f14 text-themeRed`}
          >
            {errorMessage.match(/"([^"]+)"/)?.[1] ||
              errorMessage
                .replace(/^\s*\d{3}\s+[A-Z_]+\s*/g, "")
                .replace(/^"+|"+$/g, "")
                .trim()}
          </p>
        </form>

        {/*<div className="max-w-[400px] w-full mx-auto mt-6 lg:mt-10">*/}
        {/*  <p className="text-f12 lg:text-f14 text-themeBlack font-medium">*/}
        {/*    {dict("common.login.notice")}*/}
        {/*  </p>*/}
        {/*  <p className="mt-[12px] lg:mt-5 text-f12 font-bold theme-black">*/}
        {/*    {dict("common.login.listTitle")}*/}
        {/*  </p>*/}
        {/*  <ul className="bullet-list mt-1">*/}
        {/*    /!* <li>{dict("common.login.list.desc1")}</li> *!/*/}
        {/*    <li>{dict("common.login.list.desc2")}</li>*/}
        {/*  </ul>*/}
        {/*</div>*/}
      </Modal>
    </div>,
    document.body,
  );
}
export default FindPwModal;
