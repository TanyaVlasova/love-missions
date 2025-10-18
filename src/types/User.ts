export type UserInfo = {
  gender?: Gender;
  mode?: Mode;
  completeProfile: boolean;
};

export type Gender = "male" | "female";
export type Mode = "visible" | "hidden";
