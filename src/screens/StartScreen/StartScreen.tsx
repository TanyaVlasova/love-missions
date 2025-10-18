"use client";

import { defaultUserInfo, USER_INFO } from "@/constants/user";
import useLocalStorage from "@/hook/useLocalStorage";
import useRenderType from "@/hook/useRenderType";
import ButtonLink from "@/components/ButtonLink";
import styles from "./StartScreen.module.css";

import type { FC } from "react";
import type { UserInfo } from "@/types/User";

const StartScreen: FC = () => {
  const [userInfo] = useLocalStorage<UserInfo>(USER_INFO, defaultUserInfo);
  const { isSSR } = useRenderType();
  const link = userInfo.completeProfile ? "/tasks" : "/profile";
  const linkText = userInfo.completeProfile ? "Продолжить" : "Начать";

  if (isSSR || !userInfo) return;

  return (
    <div className={styles.container}>
      <div className={styles.title}>Love Missions</div>
      <div className={styles.description}>
        Давай будем делать приятности <br /> друг другу чаще
      </div>
      <div className={styles.emoji}>🫶🏻</div>
      <ButtonLink href={link}>{linkText}</ButtonLink>
    </div>
  );
};

export default StartScreen;
