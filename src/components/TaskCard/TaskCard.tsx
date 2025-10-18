import cn from "classnames";

import formatToThreeDigits from "@/utils/formatToThreeDigits";
import styles from "./TaskCard.module.css";

import type { FC, HTMLAttributes } from "react";
import type { Task } from "@/types/Task";

interface TaskCardProps extends HTMLAttributes<HTMLDivElement> {
  task: Task;
}

const TaskCard: FC<TaskCardProps> = (props) => {
  const { className, task, ...restProps } = props;
  const number = formatToThreeDigits(task.id);

  return (
    <div
      {...restProps}
      className={cn(styles.card, className, {
        [styles.completed]: task.isCompleted,
      })}
    >
      <div className={styles.head}>
        <div className={styles.number}>{number}</div>
        <div className={styles.checkbox} />
      </div>
      <div className={styles.name}>{task.name}</div>
      <div className={styles.description}>{task.description}</div>
    </div>
  );
};

export default TaskCard;
