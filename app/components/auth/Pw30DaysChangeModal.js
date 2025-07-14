"use client";
import _axios from "@/app/lib/axios";
import icoClose from "@images/icon/ic_close.svg";
import eyeOff from "@images/icon/ico-visibility_off.svg";
import eyeOn from "@images/icon/ico-visibility_on.svg";
import logo from "@images/logo-login.svg";
import { Input, Modal } from "antd";
import Cookies from "js-cookie";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function Pw30DaysChangeModal({ open, onClose, onSuccess }) {
  const dict = useTranslations();
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [disabled, setDisabled] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const isValid =
      password &&
      newPassword &&
      confirmPassword &&
      newPassword !== password &&
      newPassword === confirmPassword;
    setDisabled(!isValid);
  }, [password, newPassword, confirmPassword]);

  const handleChangePassword = async () => {
    try {
      const res = await _axios.post("/api/v1/user/change-password", {
        password,
        newPassword,
        confirmPassword,
      });

      if (res.data.success) {
        setErrorMessage("");
        setPassword("");
        setNewPassword("");
        setConfirmPassword("");
        onClose();
        onSuccess?.();
      }
    } catch (error) {
      if (error?.response?.status === 400) {
        setErrorMessage(error.response.data.message);
      } else {
        alert("Password change failed");
      }
    }
  };

  const handleNextChangePassword = () => {
    Cookies.set("change7days", true, {
      expires: 7,
    });
    onClose();
  };

  if (!isMounted) return null;

  return createPortal(
    <div className="flex flex-col gap-3 max-w-[600px] mx-auto ">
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
            onClick={onClose}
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
        <div className="flex flex-col gap-2 lg:gap-3 max-w-[400px] w-full mx-auto">
          <Input.Password
            rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px]"
            className="lex-1 max-h-[34px] h-full lg:h-[41px] p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite placeholder-themeLGrey box-border flex-1"
            placeholder={dict("common.login.pwPlaceholder")}
            iconRender={(visible) => (
              <Image src={visible ? eyeOff : eyeOn} alt="ico" />
            )}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input.Password
            rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px]"
            className="flex-1 max-h-[34px] h-full lg:h-[41px] p-2 lg:p-2.5 text-f12 lg:text-f14  rounded border border-themeWhite placeholder-themeLGrey box-border"
            placeholder={dict("common.login.pwPlaceholder")}
            iconRender={(visible) => (
              <Image src={visible ? eyeOff : eyeOn} alt="ico" />
            )}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <p className="mt-1 text-f12 text-themeblack">
            {dict("common.login.pwChangeRule")}
          </p>
          <Input.Password
            rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px]"
            className="flex-1 lg:mt-4 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite placeholder-themeLGrey box-border"
            placeholder={dict("common.login.pwPlaceholder")}
            iconRender={(visible) => (
              <Image src={visible ? eyeOff : eyeOn} alt="ico" />
            )}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <div className="flex justify-between gap-2 lg:gap-2.5 ">
            <button
              onClick={handleNextChangePassword}
              className="max-w-[195px] w-full lg:h-10 h-[34px] bg-themeLGrey text-themeBlack font-semibold rounded overflow-hidden"
            >
              {dict("common.login.pwNextChangeBtn")}
            </button>

            <button
              onClick={handleChangePassword}
              disabled={disabled}
              className="lg:max-w-[400px] w-full lg:h-10 h-[34px] bg-themeBlack text-themeWhite font-semibold rounded overflow-hidden disabled:!bg-themewhite disabled:!text-themeGrey disabled:!text-opacity-50"
            >
              {dict("common.login.pwChangeBtnS")}
            </button>
          </div>
          <p
            className={`${errorMessage === "" ? "hidden" : "block h-min"}  lg:pt-1 mx-auto text-center text-f12 lg:text-f14 text-themeRed`}
          >
            {errorMessage}
          </p>
        </div>

        <div className="max-w-[400px] w-full mx-auto mt-6 lg:mt-10 ">
          <p className="text-f12 lg:text-f14 text-themeBlack font-medium">
            {dict("common.login.pwChangeNotice")}
          </p>
          <p className="mt-3 lg:mt-5 text-f12 font-bold theme-black">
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
