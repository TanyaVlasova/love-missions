"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { defaultUserInfo, USER_INFO } from "@/constants/user";
import { tasks } from "@/data/tasks";
import useLocalStorage from "@/hook/useLocalStorage";
import TaskCard from "@/components/TaskCard";
import styles from "./TaskScreen.module.css";

import type { FC } from "react";
import type { UserInfo } from "@/types/User";
import type { Task } from "@/types/Task";

gsap.registerPlugin(ScrollTrigger);

const TaskScreen: FC = () => {
  const [userInfo, setUserInfo] = useLocalStorage<UserInfo>(
    USER_INFO,
    defaultUserInfo
  );
  const [currentTasks, setCurrentTasks] = useState<Task[]>([]);
  const pageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const circlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const init = useRef(false);
  const router = useRouter();

  useEffect(() => {
    switch (userInfo.gender) {
      case "male": {
        setCurrentTasks(tasks.male);
        return;
      }
      case "female": {
        setCurrentTasks(tasks.female);
        return;
      }
      default: {
        router.replace("/profile");
      }
    }
  }, [router, userInfo.gender]);

  useEffect(() => {
    if (
      init.current ||
      !currentTasks ||
      !pageRef.current ||
      !containerRef.current ||
      !circlesRef.current
    )
      return;

    ScrollTrigger.create({
      trigger: pageRef.current,
      start: "top top",
      end: "bottom bottom",
      pin: containerRef.current,
    });

    gsap.fromTo(
      circlesRef.current,
      {
        rotation: 30,
      },
      {
        rotation: -30,
        ease: "power2.inOut",
        stagger: 0.06,
        scrollTrigger: {
          trigger: pageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );

    init.current = true;
  }, [currentTasks]);

  if (!currentTasks.length) return;

  return (
    <div className={styles.page} ref={pageRef}>
      <div className={styles.container} ref={containerRef}>
        {currentTasks.map((task, index) => (
          <div
            key={task.id}
            className={styles.circle}
            ref={(circle) => {
              circlesRef.current[index] = circle;
            }}
          >
            <TaskCard className={styles.card} task={task} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskScreen;
