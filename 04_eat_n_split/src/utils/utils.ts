import { v4 as uuidv4 } from "uuid";

export const generateRandomId = (): string => {
  return uuidv4();
};

// https://pravatar.cc/images supports user IDs from 1 to 70
const generateRandomAvatarUserId = (): number => {
  return Math.floor(Math.random() * 70) + 1;
};

export const generateRandomAvatarUrl = (): string => {
  const userId = generateRandomAvatarUserId();
  return `https://i.pravatar.cc/64?u=${userId}`;
};
