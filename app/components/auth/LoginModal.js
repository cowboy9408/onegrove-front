"use client";
import _axios from "@/app/lib/axios";
import { useAuthStore } from "@/app/store/auth";
import icoClose from "@images/icon/ic_close.svg";
import eyeOff from "@images/icon/ico-visibility_off.svg";
import eyeOn from "@images/icon/ico-visibility_on.svg";
import logo from "@images/logo-login.svg";
import { Input, Modal } from "antd";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { getCookie } from "cookies-next";
import { invalidateOnAuthChange } from "@/app/lib/swrUtils";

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

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setDisabled(!(username && password));
  }, [username, password]);

  const handleLogin = async () => {
    const data = new URLSearchParams();
    data.append("username", username);
    data.append("password", password);

    const locale = getCookie('NEXT_LOCALE');
    try {
      const res = await _axios.post("/api/v1/auth/login", data, {
        headers: { "Content-Type": "application/x-www-form-urlencoded", "X-Locale": locale},
      });

      if (res.status === 200) {
        setAccessToken(res.data.accessToken);
        
        // 필요한 필드만 저장 (accessToken 제외)
        const {
          accessToken, warningLogin, isInit, ...restUserInfo
        } = res.data;
        setUserInfo(restUserInfo);
        
        setUsername("");
        setPassword("");
        setErrorMessage("");
        onClose();
        onSuccess?.({
          warningLogin: res.data.warningLogin,
          isInit: res.data.isInit,
        });

        onSuccess?.({ warningLogin, isInit });

        // SWR 캐시 무효화하여 자동으로 데이터 재요청
        invalidateOnAuthChange();
        
        // 50vh만큼 자동 스크롤
        setTimeout(() => {
          const currentScrollY = window.scrollY;
          const targetScrollY = currentScrollY + window.innerHeight;
          window.scrollTo({
            top: targetScrollY,
            behavior: 'smooth'
          });
        }, 100); // SWR 리패칭 후 스크롤 실행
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
          <div className="flex flex-col gap-2.5 justify-center items-center lg:mt-10">
            <Image src={logo} alt="logo" width={166} height={20} />
            <h1 className="text-f20 font-semibold text-themeBlack">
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
              router.push("/work");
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="flex flex-col gap-[12px] max-w-[400px] w-full mx-auto"
        >
          <Input
            placeholder={dict("common.login.idPlaceholder")}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
          />
          <Input.Password
            className="p-2.5 text-f14  rounded border border-themeLGrey placeholder-themeLGrey box-border flex-1"
            placeholder={dict("common.login.pwPlaceholder")}
            iconRender={(visible) => (
              <Image src={visible ? eyeOn : eyeOff} alt="ico" />
            )}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            disabled={disabled}
            // onClick={handleLogin}
            className="lg:max-w-[400px] w-full lg:h-10  h-[34px] bg-themeBlack text-themeWhite font-semibold rounded overflow-hidden  disabled:bg-themeWhite disabled:!text-themeGrey"
          >
            {dict("common.login.button")}
          </button>

          <p
            className={`${errorMessage === "" ? "hidden" : "block h-min"} lg:pt-4 mx-auto text-center font-f14 text-themeRed`}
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
            <li>{dict("common.login.list.desc1")}</li>
            <li>{dict("common.login.list.desc2")}</li>
          </ul>
        </div>
      </Modal>
    </div>,
    document.body,
  );
}
