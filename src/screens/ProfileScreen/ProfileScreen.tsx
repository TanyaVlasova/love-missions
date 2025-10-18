"use client";

import { useCallback, useState } from "react";
import cn from "classnames";

import { defaultUserInfo, USER_INFO } from "@/constants/user";
import useLocalStorage from "@/hook/useLocalStorage";
import ButtonLink from "@/components/ButtonLink";
import styles from "./ProfileScreen.module.css";

import type { FC, MouseEvent } from "react";
import type { Gender, Mode, UserInfo } from "@/types/User";

const ProfileScreen: FC = () => {
  const [gender, setGender] = useState<Gender>();
  const [mode, setMode] = useState<Mode>();
  const [, setUserInfo] = useLocalStorage<UserInfo>(USER_INFO, defaultUserInfo);

  const handleSaveProfile = useCallback(
    (event: MouseEvent) => {
      if (!gender || !mode) {
        event.preventDefault();
        return;
      }

      setUserInfo((prevUserInfo) => ({
        ...prevUserInfo,
        completeProfile: true,
        gender,
        mode,
      }));
    },
    [gender, mode, setUserInfo]
  );

  return (
    <div className={styles.container}>
      <div className={styles.title}>Пару вопросов</div>
      <div className={styles.rules}>
        <div className={styles.rule}>
          Всего по 15 карточек с заданиями для каждого и 15 совместных
        </div>
        <div className={styles.rule}>Задания не сложные и не напряжные</div>
        <div className={styles.rule}>
          Они позволят проявить свою любовь и заботу
        </div>
      </div>

      <div className={styles.field}>
        <div className={styles.question}>Я</div>
        <div>
          <div className={styles.variant}>
            <div
              className={cn(styles.radio, {
                [styles.selected]: gender === "male",
              })}
              onClick={() => setGender("male")}
            />
            <div className={styles.label}>Вася</div>
          </div>
          <div className={styles.variant}>
            <div
              className={cn(styles.radio, {
                [styles.selected]: gender === "female",
              })}
              onClick={() => setGender("female")}
            />
            <div className={styles.label}>Таня</div>
          </div>
        </div>
      </div>

      <div className={styles.field}>
        <div className={styles.question}>Я хочу</div>
        <div>
          <div className={styles.variant}>
            <div
              className={cn(styles.radio, {
                [styles.selected]: mode === "visible",
              })}
              onClick={() => setMode("visible")}
            />
            <div className={styles.label}>
              Видеть все задания карточек сразу, <br /> выбирать понравившееся
            </div>
          </div>
          <div className={styles.variant}>
            <div
              className={cn(styles.radio, {
                [styles.selected]: mode === "hidden",
              })}
              onClick={() => setMode("hidden")}
            />
            <div className={styles.label}>
              Выбирать случайную карточку, <br /> пусть будет сюрприз
            </div>
          </div>
        </div>
      </div>

      <ButtonLink href="/tasks" onClick={handleSaveProfile}>
        Продолжить
      </ButtonLink>
    </div>
  );
};

export default ProfileScreen;
