"use client";
import _axios from "@/app/lib/axios";
import { useAuthStore } from "@/app/store/auth";
import icoClose from "@images/icon/ic_close.svg";
import logo from "@images/logo-login.svg";
import { Modal, Input } from "antd";

import eyeOff from "@images/icon/ico-visibility_off.svg";
import eyeOn from "@images/icon/ico-visibility_on.svg";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { PwChangeModalContext } from "./PwChangeModalContext";
import { createPortal } from "react-dom";

export function PwChangeModalProvider({ children }) {
  const dict = useTranslations();
  const [isMounted, setIsMounted] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const [modalOpen, setModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogin = async () => {
    const data = new URLSearchParams();
    data.append("username", username);
    data.append("password", password);

    try {
      const res = await _axios.post("/api/v1/user/change-password", data, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });
      if (res.status === 200) {
        setAccessToken(res.data.accessToken);
        setModalOpen(false);
        setErrorMessage("");
      }
    } catch (error) {
      if (error.status === 400) {
        console.log(error.response.data.message);
        setErrorMessage(error.response.data.message);
      } else {
        alert("Login failed");
      }
    }
  };

  const showPwChangeModal = useCallback(() => {
    setModalOpen(true);
  }, []);

  const closeLoginModal = () => {
    setModalOpen(false);
  };

  return (
    <PwChangeModalContext.Provider value={{ showPwChangeModal }}>
      {children}
      {isMounted &&
        createPortal(
          <div className="flex flex-col gap-[12px] max-w-[600px] mx-auto ">
            <Modal
              rootClassName="login-modal"
              title={
                <div className="flex flex-col gap-2.5 justify-center items-center lg:mt-10">
                  <Image src={logo} alt={"logo"} width={166} height={20} />
                  <h1 className="text-f20 font-semibold text-themeBlack">
                    {dict("common.login.title")}
                  </h1>
                </div>
              }
              centered
              open={modalOpen}
              footer={null}
              closeIcon={
                <Image
                  src={icoClose}
                  width={40}
                  height={40}
                  alt="close"
                  className="lg:w-10 lg:h-10"
                  onClick={closeLoginModal}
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
              <div className="flex flex-col gap-[12px] max-w-[400px] w-full mx-auto">
                <Input.Password
                  className="p-2.5 text-f14  rounded border border-themeLGrey placeholder-themeLGrey box-border flex-1"
                  placeholder={dict("common.login.pwPlaceholder")}
                  iconRender={(visible) => (
                    <Image src={visible ? eyeOn : eyeOff} alt={"ico"} />
                  )}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Input.Password
                  className="lg:mt-4 p-2.5 text-f14  rounded border border-themeLGrey placeholder-themeLGrey box-border flex-1"
                  placeholder={dict("common.login.pwPlaceholder")}
                  iconRender={(visible) => (
                    <Image src={visible ? eyeOn : eyeOff} alt={"ico"} />
                  )}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <p className="mt-1 text-f12 text-themeblack">
                  {dict("common.login.pwChangeRule")}
                </p>
                <Input.Password
                  className="lg:mt-4 p-2.5 text-f14  rounded border border-themeLGrey placeholder-themeLGrey box-border flex-1"
                  placeholder={dict("common.login.pwPlaceholder")}
                  iconRender={(visible) => (
                    <Image src={visible ? eyeOn : eyeOff} alt={"ico"} />
                  )}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  onClick={handleLogin}
                  className="lg:max-w-[400px] w-full lg:h-10 bg-themeBlack text-themeWhite font-semibold rounded overflow-hidden  disabled:!bg-themewhite disabled:!text-themeGrey"
                >
                  {dict("common.login.pwChangeBtn")}
                </button>
                <p
                  className={`${errorMessage === "" ? "hidden" : "block h-min"} lg:pt-4 mx-auto text-center font-f14 text-themeRed`}
                >
                  {errorMessage}
                </p>
              </div>
              <div className="max-w-[400px] w-full mx-auto lg:mt-10 ">
                <p className="text-f14 text-themeBlack font-medium">
                  {dict("common.login.pwChangeNotice")}
                </p>
                <p className="lg:mt-5 text-f12 font-bold theme-black">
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
        )}
    </PwChangeModalContext.Provider>
  );
}
