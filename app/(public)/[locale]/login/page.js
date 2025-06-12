"use client";
import _axios from "@/app/lib/axios";
import { useAuthStore } from "@/app/store/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Modal } from "antd";
import Image from "next/image";
import logo from "@images/logo-login.svg";
import icoClose from "@images/icon/ic_close.svg";
import "/style/common.scss";

export default function LoginPage() {
  const dict = useTranslations();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const [modalOpen, setModalOpen] = useState(false);

  const handleLogin = async () => {
    const res = await _axios.post("/api/auth/login", {
      email,
      password,
    });

    if (res.statusText === "OK") {
      setAccessToken(res.data.accessToken);
      setModalOpen(false);
      router.push("/dashboard");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="pt-[200px] bg-themeBlack min-h-[calc(100vh-320px)]">
      <button type="button" onClick={() => setModalOpen(true)}>
        modal button
      </button>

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
            <input
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="p-2.5 text-f14  rounded border border-themeLGrey placeholder-themeLGrey box-border flex-1"
            />
            <button
              onClick={handleLogin}
              disabled
              className="lg:max-w-[400px] w-full lg:h-10 bg-themeBlack text-themeWhite font-semibold rounded overflow-hidden  disabled:!bg-themewhite disabled:!text-themeGrey"
            >
              {dict("common.login.button")}
            </button>
          </div>
          <div className="max-w-[400px] w-full mx-auto lg:mt-10 ">
            <p className="text-f14 text-themeBlack font-medium">
              {dict("common.login.notice")}
            </p>
            <p className="lg:mt-5 text-f12 font-bold theme-black">
              {dict("common.login.listTItle")}
            </p>
            <ul className="bullet-list mt-1">
              <li>{dict("common.login.list.desc1")}</li>
              <li>{dict("common.login.list.desc2")}</li>
            </ul>
          </div>
          {/*todo 하단 문구 추후 삭제 예정*/}
          <p>test@test.com / 1234 로 로그인 가능합니다</p>
        </Modal>
      </div>
    </div>
  );
}
